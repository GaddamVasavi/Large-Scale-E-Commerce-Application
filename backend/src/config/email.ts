import nodemailer from 'nodemailer';
import { env } from './env';
import { logger } from './logger';

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const sendEmail = async (to: string, subject: string, html: string): Promise<void> => {
  try {
    const mailOptions = {
      from: `"${env.FROM_NAME}" <${env.FROM_EMAIL}>`,
      to,
      subject,
      html,
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    logger.error(`Error sending email to ${to}:`, error);
    throw error;
  }
};

export const emailTemplates = {
  welcome: (name: string) => `
    <h1>Welcome to ${env.FROM_NAME}, ${name}!</h1>
    <p>We are thrilled to have you on board.</p>
  `,
  passwordReset: (resetUrl: string) => `
    <h1>Password Reset Request</h1>
    <p>You requested a password reset. Click the link below to reset your password:</p>
    <a href="${resetUrl}">Reset Password</a>
    <p>If you didn't request this, you can safely ignore this email.</p>
  `,
  orderConfirmation: (orderNumber: string, total: string) => `
    <h1>Order Confirmation</h1>
    <p>Thank you for your order! Your order number is ${orderNumber}.</p>
    <p>Total amount: ${total}</p>
  `,
  emailVerification: (verifyUrl: string) => `
    <h1>Verify Your Email</h1>
    <p>Please verify your email address by clicking the link below:</p>
    <a href="${verifyUrl}">Verify Email</a>
  `
};
