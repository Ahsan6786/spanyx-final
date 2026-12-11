export interface CookieSetOptions {
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: 'lax' | 'strict' | 'none' | 'Lax' | 'Strict' | 'None';
  path?: string;
  maxAge?: number;
  expires?: Date;
  domain?: string;
}

class RequestCookies {
  private map = new Map<string, string>();

  constructor(cookieHeader: string | null) {
    if (!cookieHeader) return;
    const pairs = cookieHeader.split(';');
    for (const pair of pairs) {
      const idx = pair.indexOf('=');
      if (idx === -1) continue;
      const rawName = pair.slice(0, idx).trim();
      const rawVal = pair.slice(idx + 1).trim();
      if (!rawName) continue;
      try {
        this.map.set(rawName, decodeURIComponent(rawVal));
      } catch {
        this.map.set(rawName, rawVal);
      }
    }
  }

  get(name: string): { name: string; value: string } | undefined {
    const value = this.map.get(name);
    if (value === undefined) return undefined;
    return { name, value };
  }

  has(name: string): boolean {
    return this.map.has(name);
  }
}

class ResponseCookies {
  private headers: Headers;

  constructor(headers: Headers) {
    this.headers = headers;
  }

  set(name: string, value: string, options: CookieSetOptions = {}): void {
    const parts = [`${name}=${encodeURIComponent(value)}`];
    parts.push(`Path=${options.path || '/'}`);
    if (options.maxAge !== undefined) {
      parts.push(`Max-Age=${Math.floor(options.maxAge)}`);
    }
    if (options.expires) {
      parts.push(`Expires=${options.expires.toUTCString()}`);
    }
    if (options.domain) {
      parts.push(`Domain=${options.domain}`);
    }
    if (options.httpOnly) {
      parts.push('HttpOnly');
    }
    if (options.secure) {
      parts.push('Secure');
    }
    if (options.sameSite) {
      const normalized =
        options.sameSite.charAt(0).toUpperCase() + options.sameSite.slice(1).toLowerCase();
      parts.push(`SameSite=${normalized}`);
    }
    this.headers.append('Set-Cookie', parts.join('; '));
  }

  delete(name: string, path = '/'): void {
    this.headers.append(
      'Set-Cookie',
      `${name}=; Path=${path}; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT`
    );
  }
}

export class NextRequest extends Request {
  readonly cookies: RequestCookies;

  constructor(input: string | URL | Request, init?: RequestInit) {
    super(input, init);
    this.cookies = new RequestCookies(this.headers.get('cookie'));
  }
}

export class NextResponse extends Response {
  readonly cookies: ResponseCookies;

  constructor(body?: BodyInit | Buffer | null, init?: ResponseInit) {
    const normalizedBody =
      Buffer.isBuffer(body) ? new Uint8Array(body) : (body as BodyInit | null | undefined);
    super(normalizedBody, init);
    this.cookies = new ResponseCookies(this.headers);
  }

  static json(data: unknown, init?: ResponseInit): NextResponse {
    const headers = new Headers(init?.headers);
    if (!headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json; charset=utf-8');
    }
    return new NextResponse(JSON.stringify(data), {
      ...init,
      headers,
    });
  }
}
