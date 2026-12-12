import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { getBlogBySlug, getBlogById, incrementBlogViews } from '../../../db/queries.ts';
import { getAdminFromRequest } from '../../../auth/index.ts';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    let blog = getBlogBySlug(slug);

    if (!blog) {
      // Also check by ID fallback
      blog = getBlogById(slug);
    }

    if (!blog) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    // Only allow viewing drafts when authenticated as an admin with ?preview=true
    const url = new URL(req.url);
    const wantsPreview = url.searchParams.get('preview') === 'true';
    const isAdminPreview = wantsPreview && Boolean(getAdminFromRequest(req));

    if (blog.status !== 'published' && !isAdminPreview) {
      return NextResponse.json({ error: 'Blog not published' }, { status: 404 });
    }

    // Increment views asynchronously if public published view
    if (blog.status === 'published' && !isAdminPreview) {
      incrementBlogViews(blog.id);
    }

    return NextResponse.json({ success: true, blog });
  } catch (err: any) {
    console.error('Failed to fetch blog by slug:', err);
    return NextResponse.json({ error: 'Failed to fetch blog' }, { status: 500 });
  }
}

