import { NextRequest, NextResponse } from '../../../http/nextCompat.ts';
import { createCareerApplication, getCareerPostingById } from '../../../db/queries.ts';
import { checkSlidingRateLimit, extractClientIp } from '../../../http/rateLimit.ts';
import { getDb } from '../../../db/index.ts';
import { upsertCommunicationContact } from '../../../db/communicationSchema.ts';

export async function POST(request: NextRequest) {
  try {
    const clientIp = extractClientIp(request);
    const rate = checkSlidingRateLimit('careers_apply', clientIp, 10 * 60_000, 12);
    if (!rate.allowed) {
      return NextResponse.json(
        { success: false, error: `Too many applications submitted. Please wait ${rate.retryAfterSec} seconds.` },
        { status: 429, headers: { 'Retry-After': String(rate.retryAfterSec) } }
      );
    }

    const body = await request.json();

    if (typeof body?._spx_hp === 'string' && body._spx_hp.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: 'Application submitted successfully',
      });
    }

    const {
      posting_id,
      applicant_name,
      applicant_email,
      applicant_phone,
      experience_level,
      current_college_or_company,
      graduation_year,
      portfolio_or_linkedin,
      resume_url_or_text,
      cover_note,
    } = body;

    if (!posting_id || !applicant_name || !applicant_email || !applicant_phone || !experience_level) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required fields (Name, Email, Phone, Experience Level).' },
        { status: 400 }
      );
    }

    const validLevels = ['Student', 'Fresher', 'Experienced Professional'];
    if (!validLevels.includes(experience_level)) {
      return NextResponse.json(
        { success: false, error: 'Invalid experience level selected.' },
        { status: 400 }
      );
    }

    const posting = getCareerPostingById(posting_id);
    if (!posting) {
      return NextResponse.json(
        { success: false, error: 'Opportunity not found.' },
        { status: 404 }
      );
    }

    const appType: 'internship' | 'job' = posting.posting_type === 'internship' ? 'internship' : 'job';

    const application = createCareerApplication({
      posting_id: posting.id,
      posting_title: posting.title,
      posting_type: appType,
      applicant_name: applicant_name.trim(),
      applicant_email: applicant_email.trim().toLowerCase(),
      applicant_phone: applicant_phone.trim(),
      experience_level,
      current_college_or_company: current_college_or_company?.trim(),
      graduation_year: graduation_year?.trim(),
      portfolio_or_linkedin: portfolio_or_linkedin?.trim(),
      resume_url_or_text: resume_url_or_text?.trim(),
      cover_note: cover_note?.trim(),
    });

    upsertCommunicationContact(getDb(), {
      email: String(body.applicant_email).trim().toLowerCase(),
      fullName: String(body.applicant_name).trim(),
      phone: body.applicant_phone ? String(body.applicant_phone).trim() : null,
      company: body.current_college_or_company ? String(body.current_college_or_company).trim() : null,
      subject: `Career Application: ${posting.title}`,
      message: body.cover_note ? String(body.cover_note).trim() : null,
      source: 'career_application',
      serviceInterest: posting.title,
      leadId: `career_${application.id}`,
      createdAt: application.created_at,
    });

    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully',
      application_id: application.id,
    });
  } catch (error) {
    console.error('Error submitting career application:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit application. Please try again.' },
      { status: 500 }
    );
  }
}

