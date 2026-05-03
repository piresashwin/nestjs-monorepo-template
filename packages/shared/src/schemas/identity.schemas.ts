import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email(),
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
