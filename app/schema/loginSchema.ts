import { z } from "zod";

// 1. Define the validation schema
export const loginSchema = z.object({
    username: z.string()
                .min(3, "Username must be at least 3 characters")
                .max(30, 'Username cannot be longer than 30 characters'),
    password: z.string()
                .min(8, "Password must be at least 8 characters"),
});

// 2. Infer the TypeScript type from the schema
export type LoginFormData = z.infer<typeof loginSchema>;
