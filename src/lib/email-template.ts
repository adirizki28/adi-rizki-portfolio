import { projectsData, type Locale } from "@/data/portfolio";

export interface ApplicationEmailInput {
  locale: Locale;
  company: string;
  role: string;
  hrName?: string;
  selectedSlugs: string[];
  customMessage?: string;
  siteUrl: string;
  cvFileName: string;
  senderEmail: string;
}

export function buildApplicationSubject(input: {
  locale: Locale;
  role: string;
  company: string;
}) {
  return input.locale === "id"
    ? `Lamaran ${input.role} — Adi Rizki Kurniawan`
    : `Application: ${input.role} — Adi Rizki Kurniawan`;
}

export function buildApplicationEmailHtml(input: ApplicationEmailInput) {
  const isId = input.locale === "id";
  const greeting = input.hrName?.trim()
    ? isId
      ? `Yth. ${input.hrName.trim()},`
      : `Dear ${input.hrName.trim()},`
    : isId
      ? `Yth. Tim Rekrutmen ${input.company},`
      : `Dear ${input.company} Hiring Team,`;

  const selectedProjects = projectsData.filter((p) =>
    input.selectedSlugs.includes(p.slug)
  );

  const defaultBody = isId
    ? `Melalui email ini saya bermaksud menyampaikan ketertarikan untuk bergabung pada posisi <strong>${input.role}</strong> di <strong>${input.company}</strong>. Sebagai UI/UX Designer dengan pemahaman front-end, saya terbiasa merancang produk yang jelas bagi pengguna sekaligus rapi secara teknis—lengkap dengan design system, variables, komponen reusable, dan auto-layout responsif agar tim developer dapat bekerja lebih efisien.`
    : `I am writing to express my interest in the <strong>${input.role}</strong> position at <strong>${input.company}</strong>. As a UI/UX Designer with a front-end foundation, I craft interfaces that are clear for users and structured for developers—built with design systems, variables, reusable components, and responsive auto-layout to eliminate engineering guesswork.`;

  const bodyHtml = input.customMessage?.trim()
    ? input.customMessage.trim().replace(/\n/g, "<br/>")
    : defaultBody;

  const projectLinksHtml = selectedProjects
    .map(
      (p) => `
      <tr>
        <td style="padding:10px 14px;border:1px solid #eceae5;border-radius:10px;background:#ffffff;">
          <a href="${input.siteUrl}/projects/${p.slug}" style="text-decoration:none;color:#1f1e1c;font-weight:700;font-size:13px;">
            ${p.title[input.locale]} &nbsp;&#8599;
          </a>
          <div style="font-size:12px;color:#595854;margin-top:2px;">
            ${p.category[input.locale]}
          </div>
        </td>
      </tr>
      <tr><td style="height:8px;font-size:0;line-height:0;">&nbsp;</td></tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${input.locale}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${buildApplicationSubject(input)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f7f7f5;font-family:'Plus Jakarta Sans',Arial,Helvetica,sans-serif;color:#1f1e1c;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f7f7f5;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border:1px solid #eceae5;border-radius:18px;overflow:hidden;">
          
          <!-- EMAIL BANNER HEADER (600x200 Clean Light — Always renders even if images blocked) -->
          <tr>
            <td style="background-color:#f7f7f5;padding:34px 36px;border-bottom:1px solid #eceae5;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <div style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#fff0ea;border:1px solid #ffd6c5;font-size:10px;font-weight:700;letter-spacing:0.06em;color:#ff5a1f;text-transform:uppercase;">
                      &#9679; ${isId ? "Lamaran Kerja &bull; CV &amp; Portofolio" : "Job Application &bull; CV &amp; Portfolio"}
                    </div>
                    <h1 style="margin:14px 0 6px;font-size:26px;line-height:1.2;font-weight:700;color:#1f1e1c;">
                      Adi Rizki Kurniawan
                    </h1>
                    <p style="margin:0;font-size:13px;color:#595854;">
                      ${
                        isId
                          ? "UI/UX Designer &bull; Design System &amp; Front-End Ready"
                          : "UI/UX Designer &bull; Design Systems &amp; Front-End Aware"
                      }
                    </p>
                  </td>
                  <td align="right" style="vertical-align:middle;width:90px;">
                    <div style="width:64px;height:64px;border-radius:16px;background-color:#1f1e1c;color:#ffffff;font-size:22px;font-weight:700;text-align:center;line-height:64px;">
                      AR
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- EMAIL BODY -->
          <tr>
            <td style="padding:32px 36px;">
              <p style="margin:0 0 14px;font-size:14px;line-height:1.7;color:#1f1e1c;font-weight:600;">
                ${greeting}
              </p>
              <p style="margin:0 0 22px;font-size:14px;line-height:1.75;color:#4a4945;">
                ${bodyHtml}
              </p>

              <!-- Primary CTA -->
              <table role="presentation" cellspacing="0" cellpadding="0" style="margin:0 0 26px;">
                <tr>
                  <td style="border-radius:999px;background-color:#ff5a1f;">
                    <a href="${input.siteUrl}" style="display:inline-block;padding:12px 24px;font-size:13px;font-weight:700;color:#ffffff;text-decoration:none;">
                      ${isId ? "Buka Portofolio Website &#8599;" : "Open Portfolio Website &#8599;"}
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Highlighted Case Studies -->
              ${
                selectedProjects.length > 0
                  ? `<div style="margin:0 0 24px;">
                      <p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#8a8882;">
                        ${isId ? "Studi Kasus Relevan" : "Highlighted Case Studies"}
                      </p>
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                        ${projectLinksHtml}
                      </table>
                    </div>`
                  : ""
              }

              <!-- CV Attachment Info Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fff5f0;border:1px solid #ffd6c5;border-radius:12px;margin:0 0 24px;">
                <tr>
                  <td style="padding:12px 16px;font-size:12px;color:#1f1e1c;">
                    <strong style="color:#ff5a1f;">${isId ? "Lampiran CV ATS:" : "Attached ATS CV:"}</strong>
                    &nbsp;${input.cvFileName}
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 6px;font-size:14px;line-height:1.7;color:#4a4945;">
                ${
                  isId
                    ? "Besar harapan saya dapat berdiskusi lebih lanjut mengenai bagaimana saya dapat berkontribusi bersama tim Anda. Terima kasih atas waktu dan kesempatannya."
                    : "I would welcome the opportunity to discuss how my skills can support your team. Thank you for your time and consideration."
                }
              </p>

              <!-- Signature -->
              <div style="margin-top:24px;padding-top:18px;border-top:1px solid #eceae5;font-size:12px;color:#595854;line-height:1.6;">
                <strong style="color:#1f1e1c;font-size:13px;">Adi Rizki Kurniawan</strong><br />
                UI/UX Designer &amp; Visual Branding &bull; Sukabumi, Indonesia<br />
                <a href="mailto:${input.senderEmail}" style="color:#ff5a1f;text-decoration:none;">${input.senderEmail}</a>
                &nbsp;&bull;&nbsp;
                <a href="${input.siteUrl}" style="color:#595854;text-decoration:none;">${input.siteUrl.replace(/^https?:\/\//, "")}</a>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
