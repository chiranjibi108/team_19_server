//*send Email
import transporter from "../config/nodemailer.config.js";
import ENV_CONFIG from "../config/env.config.js";
export const sendEmail = async (options) => {
    try {
        const { html, subject, to, bcc, cc, attachments } = options;
        const mailOptions = {
            from: `"TEAM 19 E-COMMERCE"<${ENV_CONFIG.SMTP_USER}>`,
            to,
            subject,
            //text:"Hello, I am testing nodemailer service",
            html,
        };
        if (cc) {
            mailOptions.cc = cc;
        }
        if (bcc) {
            mailOptions.bcc = bcc;
        }
        if (attachments) {
            mailOptions.attachments = attachments;
        }
        await transporter.sendMail(mailOptions);
        console.log("email sent");
    }
    catch (error) {
        console.log(error);
    }
};
//# sourceMappingURL=nodemailer.util.js.map