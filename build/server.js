import http from "http";
import app from "./app.js";
import connectDatabase from "./config/db.config.js";
import ENV_CONFIG from './config/env.config.js';
import { verifySMTPConnection } from "./config/nodemailer.config.js";
import { sendEmail } from "./utils/nodemailer.util.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const PORT = ENV_CONFIG.PORT;
const DB_URI = ENV_CONFIG.DB_URI;
//express app instance
//http server
const server = http.createServer(app);
//connect database
connectDatabase(DB_URI);
//listening for request
server.listen(PORT, () => {
    verifySMTPConnection();
    sendEmail({
        to: "amritkandel60@gmail.com",
        subject: "Hello",
        html: `
             <div>
               <h1 style='color:red; font-size:28px'>Hello</h1>
               <p style='color:blue; font-size:26px;  '>from team_19 project</p>
             <div>
          `
    });
    console.log(`server is up & running at http://localhost:${PORT}`);
});
//# sourceMappingURL=server.js.map