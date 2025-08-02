import { z } from 'zod';

export const userProfileSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: 'First name must be at least 2 characters.' }),
  lastName: z
    .string()
    .min(2, { message: 'Last name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine(
      (value) =>
        !value || /^\(\d{3}\) \d{3}-\d{4}$/.test(value),
      {
        message: 'Phone number must be in the format (123) 456-7890.',
      }
    ),
});

export type UserProfileFormValues = z.infer<typeof userProfileSchema>;