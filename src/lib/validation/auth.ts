import z from "zod";
import { email, id, password, passwordsMatch, text } from "./shared";

export const loginSchema = z.object({
    email,
    password,
    redirectTo: z.string().optional().nullable()
});

export const registerSchema = z.object({
    name: text(2, 32),
    email,
    password,
    confirmPassword: password
})
.superRefine(passwordsMatch("password", "confirmPassword"));

export const passwordSchema = z.object({
    password,
    confirmPassword: password
})
.superRefine(passwordsMatch("password", "confirmPassword"));

export const resetPasswordSchema = z.object({
    code: z.string().min(8),
    newPassword: password,
    confirmNewPassword: password
})
.superRefine(passwordsMatch("newPassword", "confirmNewPassword"));

export const updatePasswordSchema = z.object({
    currentPassword: password,
    newPassword: password,
    confirmNewPassword: password
})
.superRefine(passwordsMatch("newPassword", "confirmNewPassword"));

export const updateEmailSchema = z.object({email});

export const verifyEmailSchema = z.object({
    userId: id,
    code: z.string().length(8)
});