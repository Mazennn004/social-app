import { EventEmitter } from "node:stream";
import { emailConfig } from "../../config";
import { emailClient } from "../Clients";

class EmailService {
 public emailEvents = new EventEmitter();
 
  generateEmailTemplate(content: string) {
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email</title>

    <style>
      body {
        margin: 0;
        padding: 40px 20px;
        background: #f4f4f5;
        font-family: Arial, Helvetica, sans-serif;
      }

      .container {
        max-width: 600px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      }

      .header {
        background: #2563eb;
        color: white;
        text-align: center;
        padding: 24px;
        font-size: 24px;
        font-weight: bold;
      }

      .content {
        padding: 32px;
        color: #333;
        line-height: 1.6;
        font-size: 16px;
      }

      .footer {
        padding: 20px;
        text-align: center;
        color: #888;
        font-size: 13px;
        border-top: 1px solid #eee;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">Your App</div>

      <div class="content">${content}</div>

      <div class="footer">
        © ${new Date().getFullYear()} social app. All rights reserved.
      </div>
    </div>
  </body>
</html>
`;
  }
  async sendEmail(to: string, subject: string, text: string) {
    try{
    const html = this.generateEmailTemplate(text);
    await emailClient.sendMail({
      from: emailConfig.auth.user,
      to: to,
      subject: subject,
      html: html,
    });
  }catch(error){
    console.error("Error sending email:", error);
    return null;
  }}
  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
  async sendEmailVerification(to: string, subject: string,otp:string) {
    try{
    await this.sendEmail(to, subject,`Your verification code is ${otp},please use it to verify your email address`);
  }catch(error){
    console.error("Error sending email verification:", error);
    return null;
  }}
}

export default EmailService;
