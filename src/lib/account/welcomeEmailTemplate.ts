export interface WelcomeEmailTemplateParams {
  username: string;
  setPasswordUrl: string;
  myAccountUrl: string;
  logoUrl?: string;
  siteUrl?: string;
}

export function buildWelcomeEmailHtml({
  username,
  setPasswordUrl,
  myAccountUrl,
  logoUrl = "https://pupexports.com/wp-content/uploads/2026/06/Screenshot-2026-06-22-152903.png",
  siteUrl = "https://pupexports.com",
}: WelcomeEmailTemplateParams): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const safeUser = esc(username);
  const safeSetPwd = esc(setPasswordUrl);
  const safeAccount = esc(myAccountUrl);
  const safeLogo = esc(logoUrl);
  const safeSite = esc(siteUrl);
  const displayDomain = siteUrl.replace(/^https?:\/\//i, "").replace(/\/+$/, "");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to your New Account - PUP Exports Pvt Ltd</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF6F1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#4A413C;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#FAF6F1;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="560" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;width:100%;">
          <!-- Brand Header -->
          <tr>
            <td align="center" style="padding-bottom:20px;">
              <img src="${safeLogo}" alt="PUP Exports Pvt Ltd" width="130" style="display:block;height:auto;max-height:56px;border:0;" />
            </td>
          </tr>

          <!-- Main Heading -->
          <tr>
            <td align="center" style="padding-bottom:28px;">
              <h1 style="margin:0;font-size:22px;font-weight:800;color:#191e38;letter-spacing:-0.01em;">
                Welcome to your New Account
              </h1>
            </td>
          </tr>

          <!-- Body Copy -->
          <tr>
            <td style="font-size:14px;line-height:1.65;color:#4A413C;">
              <p style="margin:0 0 16px 0;">Hi ${safeUser},</p>

              <p style="margin:0 0 16px 0;">
                Thanks for creating an account on <strong>PUP Exports Pvt Ltd</strong>. Here&rsquo;s a copy of your user details.
              </p>

              <p style="margin:0 0 14px 0;">
                Username: <strong>${safeUser}</strong>
              </p>

              <p style="margin:0 0 18px 0;">
                <a href="${safeSetPwd}" style="color:#714236;font-weight:600;text-decoration:underline;">
                  Set your new password.
                </a>
              </p>

              <p style="margin:0 0 22px 0;">
                You can access your account area to view orders, change your password, and more via the link below:
              </p>

              <!-- Primary CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 32px 0;">
                <tr>
                  <td align="center" style="background-color:#191e38;border-radius:3px;">
                    <a href="${safeAccount}" style="display:inline-block;padding:13px 26px;font-size:12px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#ffffff;text-decoration:none;">
                      GO TO MY ACCOUNT &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 4px 0;">Thanks again!</p>
              <p style="margin:0 0 36px 0;font-weight:700;color:#714236;">
                The PUP Exports Pvt Ltd Team
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="border-top:1px solid #CCB499;padding-top:22px;font-size:12px;line-height:1.6;color:#4A413C;">
              <p style="margin:0;font-weight:700;color:#191e38;">PUP Exports Pvt Ltd</p>
              <p style="margin:0;">
                <a href="${safeSite}" style="color:#714236;text-decoration:underline;">${esc(displayDomain)}</a>
              </p>
              <p style="margin:4px 0 0 0;color:#4A413C;opacity:0.8;">
                Corporate Diaries, Notebooks &amp; Bespoke Stationery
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
