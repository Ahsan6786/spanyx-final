import { CAREERS_DATA } from '@/data/careersData';

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  author_name: string;
  author_role: string | null;
  author_avatar: string | null;
  category: string;
  tags: string | null;
  read_time_minutes: number;
  status: 'draft' | 'published';
  views: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CareerPostingDbItem {
  id: string;
  title: string;
  slug: string;
  posting_type: 'internship' | 'full_time' | 'fresher';
  category: string;
  department: string;
  work_mode: string;
  location: string;
  duration: string | null;
  is_paid: number;
  stipend: string | null;
  required_skills: string | null;
  eligibility: string | null;
  certificate_available: number;
  has_ppo: number;
  description: string;
  responsibilities: string | null;
  status: 'published' | 'draft' | 'paused' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface CareerApplicationItem {
  id: string;
  posting_id: string;
  posting_title: string;
  posting_type: 'internship' | 'job';
  applicant_name: string;
  applicant_email: string;
  applicant_phone: string;
  experience_level: 'Student' | 'Fresher' | 'Experienced Professional';
  current_college_or_company: string | null;
  graduation_year: string | null;
  portfolio_or_linkedin: string | null;
  resume_url_or_text: string | null;
  cover_note: string | null;
  status: 'new' | 'reviewing' | 'shortlisted' | 'interview_scheduled' | 'accepted' | 'rejected';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

function getBackendBaseUrl(): string {
  return (process.env.BACKEND_URL || 'http://127.0.0.1:4000').replace(/\/+$/, '');
}

export async function fetchPublishedBlogs(limit = 100): Promise<{
  blogs: BlogItem[];
  total: number;
}> {
  try {
    const res = await fetch(`${getBackendBaseUrl()}/api/blogs?limit=${limit}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return { blogs: [], total: 0 };
    const data = await res.json();
    return {
      blogs: Array.isArray(data.blogs) ? data.blogs : [],
      total: typeof data.total === 'number' ? data.total : 0,
    };
  } catch {
    return { blogs: [], total: 0 };
  }
}

export async function fetchBlogBySlug(slug: string): Promise<BlogItem | null> {
  try {
    const res = await fetch(
      `${getBackendBaseUrl()}/api/blogs/${encodeURIComponent(slug)}`,
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(3000),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.blog || null;
  } catch {
    return null;
  }
}

export async function fetchPublishedCareers(): Promise<
  Array<{ slug: string; created_at?: string; updated_at?: string }>
> {
  try {
    const res = await fetch(`${getBackendBaseUrl()}/api/careers`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return CAREERS_DATA;
    const data = await res.json();
    return Array.isArray(data.postings) && data.postings.length > 0
      ? data.postings
      : CAREERS_DATA;
  } catch {
    return CAREERS_DATA;
  }
}
