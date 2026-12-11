import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { getAdminFromRequest } from '../../../auth/index.ts';
import { getConsentOverview, getConsentRecords } from '../../../db/queries.ts';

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

    const overview = getConsentOverview();
    const records = getConsentRecords(page, pageSize, search);

    return NextResponse.json({
      success: true,
      overview,
      ...records,
    });
  } catch (err: any) {
    return NextResponse.json({ error: 'Failed to fetch cookie consent analytics' }, { status: 500 });
  }
}

