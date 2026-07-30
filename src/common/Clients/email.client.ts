import nodemailer from "nodemailer";
import { emailConfig } from "../../config";



const emailClient=nodemailer.createTransport(emailConfig)

export const checkEmailService=async()=>{
try{
    await emailClient.verify()
   console.log("Email service is running")
}
catch(err:any){
    console.log("Failed to connect to email service",err.message)
}
}


export default emailClient