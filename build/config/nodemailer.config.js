import nodemailer from "nodemailer";
import ENV_CONFIG from "./env.config.js";
//*create a transporter=>A transporter is an object that handles the connection to your email service and sends messages on your behalf . you create one transporter and reuse it for all your emails.
const transporter = nodemailer.createTransport({
    host: ENV_CONFIG.SMTP_HOST,
    service: ENV_CONFIG.SMTP_SERVICE,
    port: ENV_CONFIG.SMTP_PORT,
    secure: ENV_CONFIG.SMTP_PORT === 465,
    auth: {
        user: ENV_CONFIG.SMTP_USER,
        pass: ENV_CONFIG.SMTP_PASS,
    },
});
export const verifySMTPConnection = async () => {
    try {
        await transporter.verify();
        console.log("smtp connection success.");
    }
    catch (error) {
        console.log("smtp connection error");
        console.log(error);
    }
};
export default transporter;
//myaccount
//# sourceMappingURL=nodemailer.config.js.map