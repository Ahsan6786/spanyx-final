export interface ContactConfirmationTemplateInput {
  name: string;
  email: string;
  subject: string;
}

export interface RenderedEmailTemplate {
  subject: string;
  preheader: string;
  html: string;
  text: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getEmailLogoUrl(): string {
  const explicit = (process.env.EMAIL_LOGO_URL || '').trim();
  if (explicit) return explicit;
  const base = (process.env.FRONTEND_URL || 'https://spanyx.in').replace(/\/+$/, '');
  return `${base}/logos/logo.webp`;
}

export function buildContactConfirmationEmail(
  input: ContactConfirmationTemplateInput
): RenderedEmailTemplate {
  const safeName = escapeHtml(input.name.trim() || 'there');
  const safeEmail = escapeHtml(input.email.trim());
  const safeSubject = escapeHtml(input.subject.trim() || 'General Inquiry');

  const emailSubject = 'Thank You for Reaching Out to SPANYX';
  const preheader =
    'Your inquiry has been successfully received. We look forward to connecting with you.';

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light only" />
  <title>${emailSubject}</title>
  <style type="text/css">
    :root {
      color-scheme: light only;
      supported-color-schemes: light only;
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      background-color: #FFFFFF !important;
      color: #14213D !important;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
    }
    table, td {
      border-collapse: collapse !important;
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
    }
    @media (prefers-color-scheme: dark) {
      html, body, .spx-email-bg, .spx-email-card {
        background-color: #FFFFFF !important;
        color: #14213D !important;
      }
      .spx-summary-box {
        background-color: #F8FAFC !important;
        border-color: #E5E7EB !important;
      }
      .spx-text-primary {
        color: #14213D !important;
      }
      .spx-text-secondary {
        color: #5B6472 !important;
      }
      .spx-link-blue {
        color: #1D5CFF !important;
      }
    }
    [data-ogsc] .spx-email-bg,
    [data-ogsc] .spx-email-card {
      background-color: #FFFFFF !important;
      color: #14213D !important;
    }
    [data-ogsc] .spx-text-primary {
      color: #14213D !important;
    }
    [data-ogsc] .spx-text-secondary {
      color: #5B6472 !important;
    }
    [data-ogsc] .spx-link-blue {
      color: #1D5CFF !important;
    }
    @media only screen and (max-width: 620px) {
      .spx-email-card {
        width: 100% !important;
      }
      .spx-pad {
        padding-left: 20px !important;
        padding-right: 20px !important;
      }
    }
  </style>
</head>
<body bgcolor="#FFFFFF" style="margin:0 !important; padding:0 !important; background-color:#FFFFFF !important; color:#14213D !important; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <div style="display:none; font-size:1px; color:#FFFFFF; line-height:1px; max-height:0px; max-width:0px; opacity:0; overflow:hidden;">
    ${preheader}
  </div>

  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#FFFFFF" class="spx-email-bg" style="width:100%; background-color:#FFFFFF !important; margin:0; padding:0;">
    <tr>
      <td align="center" bgcolor="#FFFFFF" style="background-color:#FFFFFF !important; padding:32px 16px 40px 16px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" bgcolor="#FFFFFF" class="spx-email-card" style="width:100%; max-width:600px; background-color:#FFFFFF !important; border:1px solid #E5E7EB !important; border-radius:8px;">
          <!-- Header / Logo -->
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:28px 36px 20px 36px;">
              <img
                src="${getEmailLogoUrl()}"
                alt="SPANYX"
                width="110"
                height="37"
                style="display:block; width:110px; height:auto; border:0; outline:none; text-decoration:none;"
              />
            </td>
          </tr>

          <!-- Subtle Divider -->
          <tr>
            <td bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:0 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td height="1" bgcolor="#E5E7EB" style="background-color:#E5E7EB !important; font-size:1px; line-height:1px; height:1px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:28px 36px 8px 36px;">
              <h1 class="spx-text-primary" style="margin:0 0 20px 0; font-size:24px; line-height:1.3; font-weight:700; color:#14213D !important; letter-spacing:-0.02em;">
                Thank you for reaching out.
              </h1>

              <p class="spx-text-primary" style="margin:0 0 16px 0; font-size:15px; line-height:1.65; color:#14213D !important;">
                Hi ${safeName},
              </p>

              <p class="spx-text-primary" style="margin:0 0 16px 0; font-size:15px; line-height:1.65; color:#14213D !important;">
                Thank you for getting in touch with SPANYX.
              </p>

              <p class="spx-text-secondary" style="margin:0 0 16px 0; font-size:15px; line-height:1.65; color:#5B6472 !important;">
                We appreciate you taking the time to share your requirements with us. Your message has been successfully received, and we&#39;re glad you considered SPANYX for your needs.
              </p>

              <p class="spx-text-secondary" style="margin:0 0 22px 0; font-size:15px; line-height:1.65; color:#5B6472 !important;">
                Every great collaboration begins with a conversation. Our team will carefully review your inquiry and connect with you shortly to understand your goals, discuss your requirements, and explore how we can bring your ideas to life.
              </p>

              <p class="spx-text-primary" style="margin:0 0 12px 0; font-size:15px; line-height:1.6; font-weight:600; color:#14213D !important;">
                Here&#39;s a quick summary of your inquiry:
              </p>
            </td>
          </tr>

          <!-- Inquiry Summary Box -->
          <tr>
            <td bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:0 36px 24px 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#F8FAFC" class="spx-summary-box" style="width:100%; background-color:#F8FAFC !important; border:1px solid #E5E7EB !important; border-radius:6px;">
                <tr>
                  <td style="padding:18px 20px; background-color:#F8FAFC !important;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                      <tr>
                        <td width="88" valign="top" class="spx-text-secondary" style="padding:4px 0; font-size:14px; line-height:1.5; font-weight:600; color:#5B6472 !important;">
                          Name:
                        </td>
                        <td valign="top" class="spx-text-primary" style="padding:4px 0; font-size:14px; line-height:1.5; color:#14213D !important;">
                          ${safeName}
                        </td>
                      </tr>
                      <tr>
                        <td width="88" valign="top" class="spx-text-secondary" style="padding:4px 0; font-size:14px; line-height:1.5; font-weight:600; color:#5B6472 !important;">
                          Email:
                        </td>
                        <td valign="top" class="spx-text-primary" style="padding:4px 0; font-size:14px; line-height:1.5; color:#14213D !important;">
                          ${safeEmail}
                        </td>
                      </tr>
                      <tr>
                        <td width="88" valign="top" class="spx-text-secondary" style="padding:4px 0; font-size:14px; line-height:1.5; font-weight:600; color:#5B6472 !important;">
                          Subject:
                        </td>
                        <td valign="top" class="spx-text-primary" style="padding:4px 0; font-size:14px; line-height:1.5; color:#14213D !important;">
                          ${safeSubject}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Closing & Signature -->
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:0 36px 28px 36px;">
              <p class="spx-text-secondary" style="margin:0 0 22px 0; font-size:15px; line-height:1.65; color:#5B6472 !important;">
                We look forward to connecting with you and exploring what&#39;s possible together.
              </p>

              <p class="spx-text-primary" style="margin:0 0 4px 0; font-size:15px; line-height:1.6; color:#14213D !important;">
                Warm regards,
              </p>
              <p class="spx-text-primary" style="margin:0 0 4px 0; font-size:15px; line-height:1.6; font-weight:700; color:#14213D !important;">
                Team SPANYX
              </p>
              <p style="margin:0; font-size:13px; line-height:1.5; font-weight:600; color:#1D5CFF !important; letter-spacing:0.01em;">
                Software. Intelligence. Innovation.
              </p>
            </td>
          </tr>

          <!-- Footer Divider -->
          <tr>
            <td bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:0 36px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td height="1" bgcolor="#E5E7EB" style="background-color:#E5E7EB !important; font-size:1px; line-height:1px; height:1px;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Minimal Footer -->
          <tr>
            <td align="left" bgcolor="#FFFFFF" class="spx-pad" style="background-color:#FFFFFF !important; padding:18px 36px 26px 36px;">
              <p class="spx-text-secondary" style="margin:0; font-size:13px; line-height:1.6; color:#5B6472 !important;">
                <a href="https://spanyx.in" class="spx-link-blue" style="color:#1D5CFF !important; text-decoration:none; font-weight:600;">spanyx.in</a>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <a href="mailto:spanyx.ai@gmail.com" class="spx-text-secondary" style="color:#5B6472 !important; text-decoration:none;">spanyx.ai@gmail.com</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    'Thank you for reaching out.',
    '',
    `Hi ${input.name.trim() || 'there'},`,
    '',
    'Thank you for getting in touch with SPANYX.',
    '',
    'We appreciate you taking the time to share your requirements with us. Your message has been successfully received, and we’re glad you considered SPANYX for your needs.',
    '',
    'Every great collaboration begins with a conversation. Our team will carefully review your inquiry and connect with you shortly to understand your goals, discuss your requirements, and explore how we can bring your ideas to life.',
    '',
    'Here’s a quick summary of your inquiry:',
    `Name: ${input.name.trim() || 'there'}`,
    `Email: ${input.email.trim()}`,
    `Subject: ${input.subject.trim() || 'General Inquiry'}`,
    '',
    'We look forward to connecting with you and exploring what’s possible together.',
    '',
    'Warm regards,',
    'Team SPANYX',
    'Software. Intelligence. Innovation.',
    '',
    'spanyx.in | spanyx.ai@gmail.com',
  ].join('\n');

  return { subject: emailSubject, preheader, html, text };
}
