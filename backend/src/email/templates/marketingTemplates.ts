import type { DatabaseSync } from 'node:sqlite';

export interface EmailTemplateSeed {
  id: string;
  slug: string;
  name: string;
  category: 'marketing' | 'newsletter' | 'announcement' | 'follow_up';
  subject: string;
  previewText: string;
  htmlContent: string;
  textContent: string;
}

function getLogoUrl(): string {
  const explicit = (process.env.EMAIL_LOGO_URL || '').trim();
  if (explicit) return explicit;
  const base = (process.env.FRONTEND_URL || 'https://spanyx.in').replace(/\/+$/, '');
  return `${base}/logos/spanyx-final-logo-done.png`;
}

function wrapCleanEmail(options: {
  title: string;
  preheader: string;
  heading: string;
  paragraphs: string[];
  highlights?: string[];
  closingParagraphs?: string[];
  ctaLabel: string;
  ctaUrl: string;
  isMarketing?: boolean;
}): string {
  const bodyHtml = options.paragraphs
    .map(
      (p, idx) =>
        `<p class="${idx === 0 ? 'spx-text-primary' : 'spx-text-secondary'}" style="margin:0 0 16px 0; font-size:15.5px; line-height:1.7; color:${
          idx === 0 ? '#14213D' : '#475569'
        } !important;">${p}</p>`
    )
    .join('\n');

  const highlightsHtml =
    options.highlights && options.highlights.length > 0
      ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin:8px 0 22px 0;">
          ${options.highlights
            .map(
              (item) => `<tr>
                <td width="14" valign="top" style="padding:5px 0; font-size:14px; font-weight:700; color:#1D5CFF !important;">&mdash;</td>
                <td valign="top" class="spx-text-primary" style="padding:5px 0 5px 8px; font-size:14.5px; line-height:1.6; color:#14213D !important;">${item}</td>
              </tr>`
            )
            .join('')}
        </table>`
      : '';

  const closingHtml =
    options.closingParagraphs && options.closingParagraphs.length > 0
      ? options.closingParagraphs
          .map(
            (p) =>
              `<p class="spx-text-secondary" style="margin:0 0 14px 0; font-size:15px; line-height:1.68; color:#475569 !important;">${p}</p>`
          )
          .join('\n')
      : '';

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light only" />
  <title>${options.title}</title>
  <style type="text/css">
    :root { color-scheme: light only; supported-color-schemes: light only; }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: #FFFFFF !important;
      color: #14213D !important;
    }
    table, td { border-collapse: collapse !important; mso-table-lspace: 0pt !important; mso-table-rspace: 0pt !important; }
    @media (prefers-color-scheme: dark) {
      html, body, .spx-bg, .spx-card { background-color: #FFFFFF !important; color: #14213D !important; }
      .spx-text-primary { color: #14213D !important; }
      .spx-text-secondary { color: #475569 !important; }
    }
    [data-ogsc] .spx-bg, [data-ogsc] .spx-card { background-color: #FFFFFF !important; color: #14213D !important; }
    [data-ogsc] .spx-text-primary { color: #14213D !important; }
    [data-ogsc] .spx-text-secondary { color: #475569 !important; }
    @media only screen and (max-width: 620px) {
      .spx-card { width: 100% !important; }
      .spx-pad { padding-left: 22px !important; padding-right: 22px !important; }
    }
  </style>
</head>
<body bgcolor="#FFFFFF" style="margin:0 !important; padding:0 !important; background-color:#FFFFFF !important; color:#14213D !important; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="display:none; font-size:1px; color:#FFFFFF; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden;">
    ${options.preheader}
  </div>
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#FFFFFF" class="spx-bg" style="width:100%; background-color:#FFFFFF !important;">
    <tr>
      <td align="center" bgcolor="#FFFFFF" style="background-color:#FFFFFF !important; padding:32px 16px 40px 16px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" bgcolor="#FFFFFF" class="spx-card" style="width:100%; max-width:600px; background-color:#FFFFFF !important; border:1px solid #E5E7EB !important; border-radius:8px;">
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:28px 40px 22px 40px;">
              <img src="${getLogoUrl()}" alt="SPANYX" width="108" height="36" style="display:block; width:108px; height:auto; border:0;" />
            </td>
          </tr>
          <tr>
            <td bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:0 40px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr><td height="1" bgcolor="#E5E7EB" style="background-color:#E5E7EB !important; height:1px; font-size:1px; line-height:1px;">&nbsp;</td></tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:34px 40px 32px 40px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:16px;">
                <tr><td width="32" height="2" bgcolor="#1D5CFF" style="background-color:#1D5CFF !important; width:32px; height:2px; font-size:1px; line-height:1px;">&nbsp;</td></tr>
              </table>
              <h1 class="spx-text-primary" style="margin:0 0 20px 0; font-size:25px; line-height:1.28; font-weight:700; color:#14213D !important; letter-spacing:-0.025em;">
                ${options.heading}
              </h1>
              ${bodyHtml}
              ${highlightsHtml}
              ${closingHtml}
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
                <tr>
                  <td bgcolor="#1D5CFF" style="background-color:#1D5CFF !important; border-radius:6px;">
                    <a href="${options.ctaUrl}" style="display:inline-block; padding:13px 26px; font-size:14px; font-weight:600; color:#FFFFFF !important; text-decoration:none; letter-spacing:-0.01em;">
                      ${options.ctaLabel}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:0 40px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr><td height="1" bgcolor="#E5E7EB" style="background-color:#E5E7EB !important; height:1px; font-size:1px; line-height:1px;">&nbsp;</td></tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:24px 40px 30px 40px;">
              <p class="spx-text-primary" style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#14213D !important;">Team SPANYX</p>
              <p style="margin:0 0 10px 0; font-size:12px; font-weight:600; color:#1D5CFF !important;">Software. Intelligence. Innovation.</p>
              <p class="spx-text-secondary" style="margin:0; font-size:12.5px; color:#5B6472 !important;">
                <a href="https://spanyx.in" style="color:#1D5CFF !important; text-decoration:none; font-weight:600;">spanyx.in</a>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <a href="mailto:spanyx.ai@gmail.com" style="color:#5B6472 !important; text-decoration:none;">spanyx.ai@gmail.com</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export const DEFAULT_MARKETING_TEMPLATES: EmailTemplateSeed[] = [
  {
    id: 'tpl_company_intro',
    slug: 'company-introduction',
    name: 'Company Introduction',
    category: 'marketing',
    subject: 'Custom Software & AI Systems Built for {{company}}',
    previewText: 'Learn how SPANYX builds reliable web platforms, SaaS products, ERP systems, and AI tools.',
    htmlContent: wrapCleanEmail({
      title: 'SPANYX Introduction',
      preheader: 'Learn how SPANYX builds reliable web platforms, SaaS products, ERP systems, and AI tools.',
      heading: 'Reliable software built for real business growth.',
      paragraphs: [
        'Hi {{name}},',
        'SPANYX builds custom web applications, SaaS platforms, ERP systems, and practical AI tools for growing businesses like {{company}}.',
        'If you are planning a new build or upgrading existing software around {{subject}}, our team can walk you through a clear plan and timeline.',
      ],
      ctaLabel: 'Explore Services',
      ctaUrl: 'https://spanyx.in/services',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, SPANYX builds custom web apps, SaaS, ERP, and AI systems for {{company}}. Visit https://spanyx.in/services',
  },
  {
    id: 'tpl_service_promo',
    slug: 'service-promotion',
    name: 'Service Promotion',
    category: 'marketing',
    subject: 'Upgrade Operations at {{company}} with Custom SaaS & ERP',
    previewText: 'Replace manual spreadsheets with fast, reliable software built for your team.',
    htmlContent: wrapCleanEmail({
      title: 'SPANYX SaaS & ERP',
      preheader: 'Replace manual spreadsheets with fast, reliable software built for your team.',
      heading: 'Software built around how your team works.',
      paragraphs: [
        'Hi {{name}},',
        'Manual spreadsheets and disconnected tools slow down daily work. We build unified dashboards, billing workflows, and custom ERP systems tailored to your exact operations.',
        'Everything is built for speed, security, and full code ownership.',
      ],
      ctaLabel: 'Book a Call',
      ctaUrl: 'https://spanyx.in/contact',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, Replace manual tools at {{company}} with custom SaaS & ERP from SPANYX. Book a call at https://spanyx.in/contact',
  },
  {
    id: 'tpl_new_service',
    slug: 'new-service-announcement',
    name: 'New Service Announcement',
    category: 'announcement',
    subject: 'New from SPANYX: Custom AI Agents for Your Business',
    previewText: 'Automate customer support, lead capture, and internal search with grounded AI.',
    htmlContent: wrapCleanEmail({
      title: 'AI Agents by SPANYX',
      preheader: 'Automate customer support, lead capture, and internal search with grounded AI.',
      heading: 'Introducing Custom AI Agents by SPANYX.',
      paragraphs: [
        'Hi {{name}},',
        'We now build custom AI agents connected directly to your website, CRM, and internal documents.',
        'Unlike generic chatbots, our AI agents answer real customer questions accurately and capture qualified project leads automatically.',
      ],
      ctaLabel: 'See AI Agents',
      ctaUrl: 'https://spanyx.in/what-we-create/ai-agents',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, See how SPANYX builds custom AI agents at https://spanyx.in/what-we-create/ai-agents',
  },
  {
    id: 'tpl_ai_newsletter',
    slug: 'ai-technology-newsletter',
    name: 'AI & Technology Newsletter',
    category: 'newsletter',
    subject: 'SPANYX Tech Notes: Faster Web Apps & Practical AI',
    previewText: 'Short engineering notes on fast page loads, reliable databases, and practical AI.',
    htmlContent: wrapCleanEmail({
      title: 'SPANYX Tech Notes',
      preheader: 'Short engineering notes on fast page loads, reliable databases, and practical AI.',
      heading: 'Practical notes from our engineering team.',
      paragraphs: [
        'Hi {{name}},',
        'This month we shared simple ways to make web apps load faster on mobile networks and keep AI chat responses accurate without high API costs.',
        'Read our latest guides anytime on the SPANYX engineering blog.',
      ],
      ctaLabel: 'Read the Blog',
      ctaUrl: 'https://spanyx.in/blog',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, Read the latest engineering notes at https://spanyx.in/blog',
  },
  {
    id: 'tpl_special_offers',
    slug: 'special-offers',
    name: 'Special Offers',
    category: 'marketing',
    subject: 'Free 45-Minute Project Scoping Session for {{company}}',
    previewText: 'Get a clear technical plan, timeline, and cost estimate for your next build.',
    htmlContent: wrapCleanEmail({
      title: 'Free Project Scoping',
      preheader: 'Get a clear technical plan, timeline, and cost estimate for your next build.',
      heading: 'Plan your next software build with clarity.',
      paragraphs: [
        'Hi {{name}},',
        'Following your interest in {{subject}}, we would be glad to offer {{company}} a free 45-minute technical scoping session.',
        'You will leave with a clear stack recommendation, milestone plan, and transparent cost estimate.',
      ],
      ctaLabel: 'Schedule Session',
      ctaUrl: 'https://spanyx.in/contact',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, Book a free 45-minute scoping session for {{company}} at https://spanyx.in/contact',
  },
  {
    id: 'tpl_business_collab',
    slug: 'business-collaboration',
    name: 'Business Collaboration',
    category: 'marketing',
    subject: 'Engineering Partnership with SPANYX',
    previewText: 'Partner with SPANYX to build client platforms, web apps, and AI systems.',
    htmlContent: wrapCleanEmail({
      title: 'Partnership with SPANYX',
      preheader: 'Partner with SPANYX to build client platforms, web apps, and AI systems.',
      heading: 'Partner with an engineering team you can count on.',
      paragraphs: [
        'Hi {{name}},',
        'SPANYX works alongside agencies, product teams, and growing companies to deliver full-stack web apps, AI workflows, and interactive websites on clear timelines.',
        'Let us know if {{company}} has upcoming projects where extra engineering capacity would help.',
      ],
      ctaLabel: 'Get in Touch',
      ctaUrl: 'https://spanyx.in/contact',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, Explore working together with SPANYX at https://spanyx.in/contact',
  },
  {
    id: 'tpl_follow_up',
    slug: 'follow-up-email',
    name: 'Follow-up Email',
    category: 'follow_up',
    subject: 'Following Up on {{subject}} — SPANYX',
    previewText: 'Checking in to see if you have any questions about your project.',
    htmlContent: wrapCleanEmail({
      title: 'Follow-up from SPANYX',
      preheader: 'Checking in to see if you have any questions about your project.',
      heading: 'Checking in on your project.',
      paragraphs: [
        'Hi {{name}},',
        'I wanted to follow up on your inquiry about {{subject}} and check if you have any updated requirements or questions.',
        'You can reply directly to this email or pick a time for a quick 15-minute call.',
      ],
      ctaLabel: 'Book a Quick Call',
      ctaUrl: 'https://spanyx.in/contact',
      isMarketing: false,
    }),
    textContent: 'Hi {{name}}, Following up on {{subject}} with SPANYX. Reply directly or visit https://spanyx.in/contact',
  },
  {
    id: 'tpl_lead_nurturing',
    slug: 'lead-nurturing',
    name: 'Lead Nurturing',
    category: 'marketing',
    subject: 'How to Launch Your Software Project Without Delays',
    previewText: 'Simple steps to scope v1, keep costs predictable, and ship on time.',
    htmlContent: wrapCleanEmail({
      title: 'Launching Software Smoothly',
      preheader: 'Simple steps to scope v1, keep costs predictable, and ship on time.',
      heading: 'Ship your first version faster and cleaner.',
      paragraphs: [
        'Hi {{name}},',
        'Most project delays come from unclear scope early on. Starting with a focused core product and clean database design keeps timelines predictable.',
        'If {{company}} is planning something around {{subject}}, you can test ideas right away on XSearch.',
      ],
      ctaLabel: 'Try XSearch',
      ctaUrl: 'https://spanyx.in/xsearch',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, Try XSearch for instant project ideas at https://spanyx.in/xsearch',
  },
  {
    id: 'tpl_product_launch',
    slug: 'product-launch',
    name: 'Product Launch',
    category: 'announcement',
    subject: 'Now Live: XSearch Project Discovery by SPANYX',
    previewText: 'Ask questions about services, timelines, and software architecture in seconds.',
    htmlContent: wrapCleanEmail({
      title: 'XSearch is Live',
      preheader: 'Ask questions about services, timelines, and software architecture in seconds.',
      heading: 'Meet XSearch by SPANYX.',
      paragraphs: [
        'Hi {{name}},',
        'We launched XSearch so founders and teams can ask questions about software architecture, timelines, and SPANYX services in plain language.',
        'Try it anytime to explore options for your next project.',
      ],
      ctaLabel: 'Open XSearch',
      ctaUrl: 'https://spanyx.in/xsearch',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, Try XSearch live at https://spanyx.in/xsearch',
  },
  {
    id: 'tpl_general_newsletter',
    slug: 'general-company-newsletter',
    name: 'General Company Newsletter',
    category: 'newsletter',
    subject: 'SPANYX Updates: New Industry Solutions & Guides',
    previewText: 'See our latest software solutions for real estate, finance, e-commerce, and more.',
    htmlContent: wrapCleanEmail({
      title: 'SPANYX Updates',
      preheader: 'See our latest software solutions for real estate, finance, e-commerce, and more.',
      heading: 'What is new at SPANYX.',
      paragraphs: [
        'Hi {{name}},',
        'Over the past quarter, our team expanded custom software solutions across Real Estate, Banking & FinTech, E-Commerce, and SaaS.',
        'You can browse all industry solutions on our website or reply anytime if {{company}} needs a hand.',
      ],
      ctaLabel: 'View Industries',
      ctaUrl: 'https://spanyx.in/industries',
      isMarketing: true,
    }),
    textContent: 'Hi {{name}}, View SPANYX industry solutions at https://spanyx.in/industries',
  },
  {
    id: 'tpl_dubai_erp_outreach',
    slug: 'dubai-ai-erp-outreach',
    name: 'Dubai AI ERP Outreach (Simple)',
    category: 'marketing',
    subject: 'AI-powered ERP for {{company}}',
    previewText: 'Bring accounting, inventory, and orders into one AI-powered ERP system.',
    htmlContent: wrapCleanEmail({
      title: 'Spanyx — AI-Powered ERP Systems',
      preheader: 'Bring accounting, inventory, and orders into one AI-powered ERP system.',
      heading: 'One ERP system with AI built in.',
      paragraphs: [
        'Hi there,',
        'I’m Ahsan from Spanyx in Dubai. We build ERP systems with AI built in.',
        'As companies grow, teams often end up copying data between accounting, inventory and order tools. We bring these into one system, where AI can help to:',
      ],
      highlights: [
        'Forecast demand from your sales history',
        'Read invoices and cut manual typing',
        'Flag unusual transactions for your team to check',
      ],
      closingParagraphs: [
        'Is improving your current system something {{company}} is considering this year? If so, would a 15-minute call be useful?',
        'Best regards,<br/><strong>Ahsan</strong><br/>Spanyx &middot; <a href="https://spanyx.in" style="color:#1D5CFF; text-decoration:none;">spanyx.in</a><br/>Sheikh Zayed Road, Dubai, UAE',
        '<span style="font-size:13px; color:#64748b;">If you’d rather not hear from me, just reply &ldquo;no thanks&rdquo; and I won’t email again.</span>',
      ],
      ctaLabel: 'Visit SPANYX Website',
      ctaUrl: 'https://spanyx.in',
      isMarketing: true,
    }),
    textContent: [
      'Hi there,',
      '',
      "I'm Ahsan from Spanyx in Dubai. We build ERP systems with AI built in.",
      '',
      'As companies grow, teams often end up copying data between accounting, inventory and order tools. We bring these into one system, where AI can help to:',
      '',
      '- forecast demand from your sales history',
      '- read invoices and cut manual typing',
      '- flag unusual transactions for your team to check',
      '',
      'Is improving your current system something {{company}} is considering this year? If so, would a 15-minute call be useful?',
      '',
      'Best regards,',
      'Ahsan',
      'Spanyx',
      'https://spanyx.in',
      'Sheikh Zayed Road, Dubai, UAE',
      '',
      'If you’d rather not hear from me, just reply "no thanks" and I won’t email again.',
    ].join('\n'),
  },
];

export function seedDefaultEmailTemplates(db: DatabaseSync): void {
  const now = new Date().toISOString();
  const stmt = db.prepare(`
    INSERT INTO email_templates (
      id, slug, name, category, subject, preview_text, html_content, text_content, is_system, created_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 'system', ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      html_content = excluded.html_content,
      subject = excluded.subject,
      preview_text = excluded.preview_text,
      text_content = excluded.text_content,
      updated_at = excluded.updated_at
    WHERE email_templates.is_system = 1
  `);

  for (const tpl of DEFAULT_MARKETING_TEMPLATES) {
    stmt.run(
      tpl.id,
      tpl.slug,
      tpl.name,
      tpl.category,
      tpl.subject,
      tpl.previewText,
      tpl.htmlContent,
      tpl.textContent,
      now,
      now
    );
  }
}

function escapeHtmlValue(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderPersonalizedEmail(
  template: { subject: string; htmlContent: string; textContent?: string | null },
  vars: {
    name?: string | null;
    email: string;
    company?: string | null;
    subject?: string | null;
    unsubscribeUrl?: string;
  }
): { subject: string; html: string; text: string } {
  const rawName = (vars.name || '').trim() || 'there';
  const rawEmail = vars.email.trim();
  const rawCompany = (vars.company || '').trim() || 'your team';
  const rawSubject = (vars.subject || '').trim() || 'your project';
  const unsubUrl = vars.unsubscribeUrl || 'https://spanyx.in/contact';

  const replaceText = (str: string) =>
    str
      .replace(/\{\{\s*name\s*\}\}/gi, rawName)
      .replace(/\{\{\s*email\s*\}\}/gi, rawEmail)
      .replace(/\{\{\s*company\s*\}\}/gi, rawCompany)
      .replace(/\{\{\s*subject\s*\}\}/gi, rawSubject)
      .replace(/\{\{\s*unsubscribe_url\s*\}\}/gi, unsubUrl);

  const replaceHtml = (str: string) =>
    str
      .replace(/\{\{\s*name\s*\}\}/gi, escapeHtmlValue(rawName))
      .replace(/\{\{\s*email\s*\}\}/gi, escapeHtmlValue(rawEmail))
      .replace(/\{\{\s*company\s*\}\}/gi, escapeHtmlValue(rawCompany))
      .replace(/\{\{\s*subject\s*\}\}/gi, escapeHtmlValue(rawSubject))
      .replace(/\{\{\s*unsubscribe_url\s*\}\}/gi, escapeHtmlValue(unsubUrl));

  return {
    subject: replaceText(template.subject),
    html: replaceHtml(template.htmlContent),
    text: replaceText(template.textContent || ''),
  };
}
