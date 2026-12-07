import nodemailer from 'nodemailer'

import { customAlphabet } from 'nanoid'
import dotenv from 'dotenv'
dotenv.config()

export const generateCode = () => {
    const nanoid = customAlphabet('1234567890ABCDEF', 8)
    const code = nanoid() //=> "4f9d1a42"
    return code
}

export const sendEmail = async (reciever, subject, content) => {
    try {
        // Create a transporter using SMTP
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false, 
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const info = await transporter.sendMail({
            from: `"PMS - PORTAL" <${process.env.SMTP_USER}>`, // sender address
            to: reciever,// list of recipients
            subject: subject, // subject line
            html: content, // HTML body
        });
        console.log("Message sent: %s", info.messageId);
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

        return true

    } catch (error) {
        console.log("Error:", error)
    }
}