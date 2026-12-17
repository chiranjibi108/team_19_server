//* format date
const formatDate = (createdAt: NativeDate) => {
  return new Date(createdAt).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  });
};

//* account created email html  template
export const accountCreatedHtml = ({
  createdAt,
  email,
  full_name,
  userAgent,
}: {
  full_name: string;
  email: string;
  createdAt: NativeDate;
  userAgent?: string;
}) => {
  const formattedDate = formatDate(createdAt);

  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Account Created Successfully</title>
    </head>

    <body style="
      margin: 0;
      padding: 0;
      background-color: #f5f3ff;
      font-family: Arial, Helvetica, sans-serif;
      color: #1f2937;
    ">

      <table width="100%" cellpadding="0" cellspacing="0"
        style="padding: 40px 15px; background-color: #f5f3ff;">

        <tr>
          <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0"
              style="
                max-width: 600px;
                background-color: #ffffff;
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 8px 30px rgba(91, 33, 182, 0.08);
              ">

              <!-- Header -->
              <tr>
                <td align="center" style="
                  padding: 40px 30px;
                  background: linear-gradient(135deg, #7c3aed, #6d28d9);
                  color: #ffffff;
                ">
                  <div style="
                    width: 64px;
                    height: 64px;
                    line-height: 64px;
                    border-radius: 50%;
                    background-color: rgba(255,255,255,0.18);
                    font-size: 32px;
                    margin-bottom: 18px;
                  ">
                    ✓
                  </div>

                  <h1 style="
                    margin: 0;
                    font-size: 26px;
                    font-weight: 700;
                  ">
                    Welcome Aboard!
                  </h1>

                  <p style="
                    margin: 12px 0 0;
                    font-size: 15px;
                    color: #ede9fe;
                  ">
                    Your account has been created successfully.
                  </p>
                </td>
              </tr>

              <!-- Content -->
              <tr>
                <td style="padding: 35px 30px;">

                  <h2 style="
                    margin: 0 0 15px;
                    font-size: 22px;
                    color: #4c1d95;
                  ">
                    Hello ${full_name},
                  </h2>

                  <p style="
                    margin: 0 0 25px;
                    font-size: 15px;
                    line-height: 1.7;
                    color: #4b5563;
                  ">
                    Thank you for joining us! We're excited to have you
                    as part of our community. Your account is now ready
                    to use.
                  </p>

                  <!-- Account Details -->
                  <div style="
                    padding: 22px;
                    background-color: #f5f3ff;
                    border: 1px solid #ddd6fe;
                    border-radius: 12px;
                  ">

                    <h3 style="
                      margin: 0 0 18px;
                      font-size: 16px;
                      color: #6d28d9;
                    ">
                      Account Information
                    </h3>

                    <p style="margin: 0 0 12px; font-size: 14px;">
                      <strong style="color: #6b21a8;">Full Name:</strong>
                      <span style="color: #374151;">${full_name}</span>
                    </p>

                    <p style="margin: 0 0 12px; font-size: 14px;">
                      <strong style="color: #6b21a8;">Email:</strong>
                      <span style="color: #374151;">${email}</span>
                    </p>

                    <p style="margin: 0; font-size: 14px;">
                      <strong style="color: #6b21a8;">Created At:</strong>
                      <span style="color: #374151;">${formattedDate}</span>
                    </p>

                  </div>

                  <!-- Security Information -->
                  <div style="
                    margin-top: 25px;
                    padding: 18px;
                    background-color: #faf5ff;
                    border-left: 4px solid #8b5cf6;
                    border-radius: 6px;
                  ">
                    <h3 style="
                      margin: 0 0 10px;
                      font-size: 15px;
                      color: #6d28d9;
                    ">
                      Security Information
                    </h3>

                    <p style="
                      margin: 0;
                      font-size: 13px;
                      line-height: 1.6;
                      color: #6b7280;
                      word-break: break-word;
                    ">
                      <strong>Device / Browser:</strong><br />
                      ${userAgent}
                    </p>
                  </div>

                  <p style="
                    margin: 25px 0 0;
                    font-size: 14px;
                    line-height: 1.7;
                    color: #4b5563;
                  ">
                    If you didn't create this account, please contact
                    our support team immediately.
                  </p>

                  <p style="
                    margin: 25px 0 0;
                    font-size: 14px;
                    color: #374151;
                  ">
                    Best regards,<br />
                    <strong style="color: #7c3aed;">The Team</strong>
                  </p>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="
                  padding: 22px 25px;
                  background-color: #faf5ff;
                  border-top: 1px solid #ede9fe;
                ">
                  <p style="
                    margin: 0 0 8px;
                    font-size: 12px;
                    color: #7c3aed;
                    font-weight: 600;
                  ">
                    Thank you for being with us!
                  </p>

                  <p style="
                    margin: 0;
                    font-size: 11px;
                    color: #9ca3af;
                    line-height: 1.6;
                  ">
                    This is an automated email. Please do not reply
                    directly to this message.
                  </p>

                  <p style="
                    margin: 12px 0 0;
                    font-size: 11px;
                    color: #a78bfa;
                  ">
                    &copy; ${new Date().getFullYear()} All rights reserved.
                  </p>
                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
  </html>
  `;

  return html;
};

//* new login detected email template
export const loginDetectedEmailTemplate = ({
  email,
  full_name,
  loginAt,
  ipAddress,
  userAgent,
}: {
  full_name: string;
  email: string;
  loginAt: NativeDate;
  ipAddress?: string;
  userAgent?: string;
}) => {
  const formattedDate = formatDate(loginAt);

  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>New Login Detected</title>
    </head>

    <body style="
      margin: 0;
      padding: 0;
      background-color: #f5f3ff;
      font-family: Arial, Helvetica, sans-serif;
      color: #1f2937;
    ">

      <table width="100%" cellpadding="0" cellspacing="0"
        style="padding: 40px 15px; background-color: #f5f3ff;">
        <tr>
          <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0"
              style="
                max-width: 600px;
                background-color: #ffffff;
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 8px 30px rgba(91, 33, 182, 0.08);
              ">

              <!-- Header -->
              <tr>
                <td align="center" style="
                  padding: 40px 30px;
                  background: linear-gradient(135deg, #7c3aed, #6d28d9);
                  color: #ffffff;
                ">
                  <div style="
                    width: 64px;
                    height: 64px;
                    line-height: 64px;
                    border-radius: 50%;
                    background-color: rgba(255,255,255,0.18);
                    font-size: 30px;
                    margin-bottom: 18px;
                  ">
                    &#128274;
                  </div>

                  <h1 style="
                    margin: 0;
                    font-size: 26px;
                    font-weight: 700;
                  ">
                    New Login Detected
                  </h1>

                  <p style="
                    margin: 12px 0 0;
                    font-size: 15px;
                    color: #ede9fe;
                  ">
                    A new sign-in to your account was detected.
                  </p>
                </td>
              </tr>

              <!-- Content -->
              <tr>
                <td style="padding: 35px 30px;">

                  <h2 style="
                    margin: 0 0 15px;
                    font-size: 22px;
                    color: #4c1d95;
                  ">
                    Hello ${full_name},
                  </h2>

                  <p style="
                    margin: 0 0 25px;
                    font-size: 15px;
                    line-height: 1.7;
                    color: #4b5563;
                  ">
                    We detected a successful login to your account.
                    We're sharing these details to help you keep your
                    account secure.
                  </p>

                  <!-- Login Status -->
                  <div style="
                    padding: 15px 18px;
                    background-color: #f5f3ff;
                    border: 1px solid #ddd6fe;
                    border-radius: 10px;
                    margin-bottom: 25px;
                  ">
                    <p style="
                      margin: 0;
                      font-size: 14px;
                      color: #6d28d9;
                      font-weight: 600;
                    ">
                      &#10003; Successful login
                    </p>
                  </div>

                  <!-- Login Details -->
                  <div style="
                    padding: 22px;
                    background-color: #faf5ff;
                    border: 1px solid #ddd6fe;
                    border-radius: 12px;
                  ">

                    <h3 style="
                      margin: 0 0 18px;
                      font-size: 16px;
                      color: #6d28d9;
                    ">
                      Login Details
                    </h3>

                    <p style="margin: 0 0 14px; font-size: 14px;">
                      <strong style="color: #6b21a8;">Account Email:</strong><br />
                      <span style="color: #374151;">${email}</span>
                    </p>

                    <p style="margin: 0 0 14px; font-size: 14px;">
                      <strong style="color: #6b21a8;">Login Date:</strong><br />
                      <span style="color: #374151;">${formattedDate}</span>
                    </p>

                    <p style="margin: 0 0 14px; font-size: 14px;">
                      <strong style="color: #6b21a8;">IP Address:</strong><br />
                      <span style="color: #374151;">${ipAddress}</span>
                    </p>

                    <p style="margin: 0; font-size: 14px;">
                      <strong style="color: #6b21a8;">Device / Browser:</strong><br />
                      <span style="
                        color: #374151;
                        word-break: break-word;
                      ">${userAgent}</span>
                    </p>

                  </div>

                  <!-- Security Warning -->
                  <div style="
                    margin-top: 25px;
                    padding: 20px;
                    background-color: #fff7ed;
                    border-left: 4px solid #f59e0b;
                    border-radius: 6px;
                  ">
                    <h3 style="
                      margin: 0 0 10px;
                      font-size: 15px;
                      color: #b45309;
                    ">
                      Wasn't You?
                    </h3>

                    <p style="
                      margin: 0;
                      font-size: 13px;
                      line-height: 1.7;
                      color: #92400e;
                    ">
                      If you don't recognize this activity, your account
                      may be at risk. Please change your password
                      immediately and review your account security.
                    </p>
                  </div>

                  <p style="
                    margin: 25px 0 0;
                    font-size: 14px;
                    line-height: 1.7;
                    color: #4b5563;
                  ">
                    If this login was yours, no further action is needed.
                    Thank you for helping us keep your account secure.
                  </p>

                  <p style="
                    margin: 25px 0 0;
                    font-size: 14px;
                    color: #374151;
                  ">
                    Best regards,<br />
                    <strong style="color: #7c3aed;">The Security Team</strong>
                  </p>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="
                  padding: 22px 25px;
                  background-color: #faf5ff;
                  border-top: 1px solid #ede9fe;
                ">
                  <p style="
                    margin: 0 0 8px;
                    font-size: 12px;
                    color: #7c3aed;
                    font-weight: 600;
                  ">
                    Your security matters to us.
                  </p>

                  <p style="
                    margin: 0;
                    font-size: 11px;
                    color: #9ca3af;
                    line-height: 1.6;
                  ">
                    This is an automated security notification.
                    Please do not reply directly to this email.
                  </p>

                  <p style="
                    margin: 12px 0 0;
                    font-size: 11px;
                    color: #a78bfa;
                  ">
                    &copy; ${new Date().getFullYear()} All rights reserved.
                  </p>
                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
  </html>
  `;

  return html;
};



export const changePasswordEmailTemplate = ({
  email,
  full_name,
  changedAt,
  ipAddress,
  userAgent,
}: {
  full_name: string;
  email: string;
  changedAt: NativeDate;
  ipAddress?: string;
  userAgent?: string;
}) => {
  const formattedDate = formatDate(changedAt);

  const html = `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Password Changed Successfully</title>
    </head>

    <body style="
      margin: 0;
      padding: 0;
      background-color: #f0fdf4;
      font-family: Arial, Helvetica, sans-serif;
      color: #1f2937;
    ">

      <table width="100%" cellpadding="0" cellspacing="0"
        style="padding: 40px 15px; background-color: #f0fdf4;">
        <tr>
          <td align="center">

            <table width="100%" cellpadding="0" cellspacing="0"
              style="
                max-width: 600px;
                background-color: #ffffff;
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 8px 30px rgba(22, 163, 74, 0.08);
              ">

              <!-- Header -->
              <tr>
                <td align="center" style="
                  padding: 40px 30px;
                  background: linear-gradient(135deg, #16a34a, #15803d);
                  color: #ffffff;
                ">
                  <div style="
                    width: 64px;
                    height: 64px;
                    line-height: 64px;
                    border-radius: 50%;
                    background-color: rgba(255,255,255,0.18);
                    font-size: 30px;
                    margin-bottom: 18px;
                  ">
                    &#128274;
                  </div>

                  <h1 style="
                    margin: 0;
                    font-size: 26px;
                    font-weight: 700;
                  ">
                    Password Changed Successfully
                  </h1>

                  <p style="
                    margin: 12px 0 0;
                    font-size: 15px;
                    color: #dcfce7;
                  ">
                    Your account password has been updated.
                  </p>
                </td>
              </tr>

              <!-- Content -->
              <tr>
                <td style="padding: 35px 30px;">

                  <h2 style="
                    margin: 0 0 15px;
                    font-size: 22px;
                    color: #166534;
                  ">
                    Hello ${full_name},
                  </h2>

                  <p style="
                    margin: 0 0 25px;
                    font-size: 15px;
                    line-height: 1.7;
                    color: #4b5563;
                  ">
                    This email confirms that your account password
                    was successfully changed. Your account security
                    is important to us, so we're sharing the details
                    of this activity.
                  </p>

                  <!-- Password Status -->
                  <div style="
                    padding: 15px 18px;
                    background-color: #f0fdf4;
                    border: 1px solid #bbf7d0;
                    border-radius: 10px;
                    margin-bottom: 25px;
                  ">
                    <p style="
                      margin: 0;
                      font-size: 14px;
                      color: #15803d;
                      font-weight: 600;
                    ">
                      &#10003; Password changed successfully
                    </p>
                  </div>

                  <!-- Password Details -->
                  <div style="
                    padding: 22px;
                    background-color: #f0fdf4;
                    border: 1px solid #bbf7d0;
                    border-radius: 12px;
                  ">

                    <h3 style="
                      margin: 0 0 18px;
                      font-size: 16px;
                      color: #15803d;
                    ">
                      Password Change Details
                    </h3>

                    <p style="margin: 0 0 14px; font-size: 14px;">
                      <strong style="color: #166534;">Account Email:</strong><br />
                      <span style="color: #374151;">${email}</span>
                    </p>

                    <p style="margin: 0 0 14px; font-size: 14px;">
                      <strong style="color: #166534;">Changed Date:</strong><br />
                      <span style="color: #374151;">${formattedDate}</span>
                    </p>

                    <p style="margin: 0 0 14px; font-size: 14px;">
                      <strong style="color: #166534;">IP Address:</strong><br />
                      <span style="color: #374151;">${ipAddress || "Not available"}</span>
                    </p>

                    <p style="margin: 0; font-size: 14px;">
                      <strong style="color: #166534;">Device / Browser:</strong><br />
                      <span style="
                        color: #374151;
                        word-break: break-word;
                      ">${userAgent || "Not available"}</span>
                    </p>

                  </div>

                  <!-- Security Warning -->
                  <div style="
                    margin-top: 25px;
                    padding: 20px;
                    background-color: #fff7ed;
                    border-left: 4px solid #f59e0b;
                    border-radius: 6px;
                  ">
                    <h3 style="
                      margin: 0 0 10px;
                      font-size: 15px;
                      color: #b45309;
                    ">
                      Didn't Change Your Password?
                    </h3>

                    <p style="
                      margin: 0;
                      font-size: 13px;
                      line-height: 1.7;
                      color: #92400e;
                    ">
                      If you didn't make this change, your account
                      may be compromised. Please secure your account
                      immediately and contact our support team.
                    </p>
                  </div>

                  <p style="
                    margin: 25px 0 0;
                    font-size: 14px;
                    line-height: 1.7;
                    color: #4b5563;
                  ">
                    If you made this change, no further action is
                    required. Thank you for helping us keep your
                    account secure.
                  </p>

                  <p style="
                    margin: 25px 0 0;
                    font-size: 14px;
                    color: #374151;
                  ">
                    Best regards,<br />
                    <strong style="color: #16a34a;">The Security Team</strong>
                  </p>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="
                  padding: 22px 25px;
                  background-color: #f0fdf4;
                  border-top: 1px solid #dcfce7;
                ">
                  <p style="
                    margin: 0 0 8px;
                    font-size: 12px;
                    color: #15803d;
                    font-weight: 600;
                  ">
                    Your security matters to us.
                  </p>

                  <p style="
                    margin: 0;
                    font-size: 11px;
                    color: #9ca3af;
                    line-height: 1.6;
                  ">
                    This is an automated security notification.
                    Please do not reply directly to this email.
                  </p>

                  <p style="
                    margin: 12px 0 0;
                    font-size: 11px;
                    color: #86efac;
                  ">
                    &copy; ${new Date().getFullYear()} All rights reserved.
                  </p>
                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
  </html>
  `;

  return html;
};
