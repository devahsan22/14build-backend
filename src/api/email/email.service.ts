import { Injectable } from '@nestjs/common';
const sgMail = require('@sendgrid/mail');
import { EmailData } from '../../constants/interfaces/email.interface';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

@Injectable()
export class EmailService {
  async sendEmail(data: EmailData): Promise<boolean> {
    try {
      const { to, templateName, templateData } = data;

      let templateId: string | null = null;

      switch (templateName) {
        case 'verifyOtp':
          templateId = process.env.OTP_VERIFY_EMAIL_TEMPLATE_ID || '';
          break;
        case 'subUserInvitaion':
          templateId = process.env.SUB_USER_INVITATION_TEMPLATE_ID || '';
          break;
      }

      const msg = {
        to,
        from: 'ra33sshah@gmail.com', // Replace with a verified sender email
        templateId,
        dynamic_template_data: templateData,
      };

      await sgMail.send(msg);
      console.log(`Email sent to ${to}`);
      return true;
    } catch (error: any) {
      console.error(
        'Error sending email:',
        error.response?.body || error.message,
      );
      throw new Error('Failed to send email');
    }
  }

  async sendCustomerEmail(data: EmailData): Promise<void> {
    try {
      const { to, from, templateName, templateData } = data;

      let templateId: string | null = null;

      switch (templateName) {
        case 'verifyOtp':
          templateId = process.env.OTP_VERIFY_EMAIL_TEMPLATE_ID || '';
          break;
        case 'subUserInvitaion':
          templateId = process.env.SUB_USER_INVITATION_TEMPLATE_ID || '';
          break;
        case 'customerEmail':
          templateId = process.env.SUB_USER_INVITATION_TEMPLATE_ID || '';
          break;
      }

      const msg = {
        to,
        from, // Replace with a verified sender email
        templateId,
        dynamic_template_data: templateData,
      };

      await sgMail.send(msg);
      console.log(`Email sent to ${to}`);
    } catch (error: any) {
      console.error(
        'Error sending email:',
        error.response?.body || error.message,
      );
      throw new Error('Failed to send email');
    }
  }
}
