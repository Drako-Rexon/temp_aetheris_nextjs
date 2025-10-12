'use server';

import { z } from 'zod';
import { contactFormSchema } from './schemas';

export type ContactFormState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    service?: string[];
    message?: string[];
  };
  success: boolean;
};

export async function submitContactForm(
  values: z.infer<typeof contactFormSchema>
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error: Please check the form fields.',
      success: false,
    };
  }

  // Here you would integrate with an email service like Resend, Sendgrid, or Nodemailer
  // using credentials from your environment variables (.env.local)
  // For example, using Resend:
  //
  // const resend = new Resend(process.env.EMAIL_API_KEY);
  // try {
  //   await resend.emails.send({
  //     from: `Contact Form <onboarding@resend.dev>`,
  //     to: process.env.ADMIN_EMAIL!,
  //     subject: `New Inquiry from ${validatedFields.data.name} - ${process.env.SITE_NAME}`,
  //     react: EmailTemplate({ ...validatedFields.data }),
  //   });
  //
  //   return { message: 'Your message has been sent successfully!', success: true };
  // } catch (error) {
  //   console.error('Email sending error:', error);
  //   return { message: 'Failed to send message. Please try again later.', success: false };
  // }
  
  console.log('Form data submitted:', validatedFields.data);

  return { message: 'Your message has been sent successfully!', success: true };
}
