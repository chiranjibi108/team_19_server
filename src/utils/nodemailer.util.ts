//*send Email

import { SendMailOptions } from "nodemailer";
import transporter from "../config/nodemailer.config.js";
import ENV_CONFIG from "../config/env.config.js";

interface IMailOptions{
    to:string | string[];
    subject:string;
    html:string;
    cc?:string | string[];
    bcc?:string | string[];
    attachments?:any[];
}

export const sendEmail = async (options:IMailOptions)=>{
      try{
        const {html,subject,to,bcc,cc,attachments}= options;
        const mailOptions: SendMailOptions = {
            from:`"TEAM 19 E-COMMERCE"<${ENV_CONFIG.SMTP_USER}>`,
            to,
            subject,
            //text:"Hello, I am testing nodemailer service",
            html,
             
        };
        if(cc) {
            mailOptions.cc=cc;

        }
        if(bcc) {
            mailOptions.bcc=bcc;
        }
        if(attachments) {
            mailOptions.attachments=attachments;
        }
        
        await transporter.sendMail(mailOptions);
        console.log("email sent")
      
      }catch(error){
         console.log(error);
      }
}