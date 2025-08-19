import nodemailer from 'nodemailer';

import { serverConfig } from '../config';

const {
  email: { from_email, password, region, username },
} = serverConfig;

// Define the interface for the email options
interface MailOptions {
  from: string;
  to: string;
  subject: string;
  html: string;
}

// Configure Nodemailer with AWS SES SMTP
const transporter = nodemailer.createTransport({
  host: `email-smtp.${region}.amazonaws.com`,
  port: 465, // Use port 465 for secure connections or 587 for STARTTLS
  secure: true, // true for port 465, false for port 587
  auth: {
    user: username, // Your SMTP username
    pass: password, // Your SMTP password
  },
});

// Function to send an email
export const sendEmail = async (to: string, subject: string, body: string): Promise<any> => {
  const mailOptions: MailOptions = {
    from: from_email!,
    to,
    subject,
    html: body,
  };

  try {
    const result = await transporter.sendMail(mailOptions);
    return result;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};
