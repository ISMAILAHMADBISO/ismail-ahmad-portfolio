import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160, 'Email address is too long.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a subject (at least 3 characters).')
    .max(150, 'Subject must be 150 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a bit more detail (at least 10 characters).')
    .max(3000, 'Message must be 3000 characters or fewer.'),
  // Honeypot anti-spam field — legitimate users leave this empty
  website: z.string().max(0, 'Invalid submission.').optional().or(z.literal('')),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const projectQuerySchema = z.object({
  category: z.string().trim().max(80).optional(),
  q: z.string().trim().max(120).optional(),
  featured: z.enum(['true', 'false']).optional(),
});
