import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../auth/index.ts';
import { getVisitorsList } from '../../../db/queries.ts';

export async function GET(req: NextRequest) {
  try {
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const pageSize = parseInt(url.searchParams.get('pageSize') || '15', 10);
    const search = url.searchParams.get('search') || undefined;

    const data = getVisitorsList(page, pageSize, search);
    return NextResponse.json({ success: true, ...data });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to fetch visitors' }, { status: 500 });
  }
}

