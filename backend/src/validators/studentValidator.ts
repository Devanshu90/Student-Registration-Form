
import { z } from "zod";

export const createStudentSchema = z.object({
    fullName: z
        .string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
        .max(100, "Name cannot exceed 100 characters"),

    email: z
        .string()
        .trim()
        .email("Enter a valid email address")
        .max(255),

    phone: z
        .string()
        .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),

    age: z
        .number()
        .int("Age must be a whole number")
        .min(16, "Student must be at least 16 years old")
        .max(100, "Invalid age"),

    course: z
        .string()
        .trim()
        .min(2, "Course name is required")
        .max(100),

    address: z
        .string()
        .trim()
        .min(5, "Address must contain at least 5 characters")
        .max(300)
});

export const updateStudentSchema = createStudentSchema
    .partial()
    .refine(
        data => Object.keys(data).length > 0,
        "Provide at least one field to update"
    );

export const updateStudentStatusSchema = z.object({
    status: z.enum(["pending", "approved", "rejected"])
});

export type CreateStudentInput = z.infer<typeof createStudentSchema>;
export type UpdateStudentInput = z.infer<typeof updateStudentSchema>;
export type UpdateStudentStatusInput = z.infer<typeof updateStudentStatusSchema>;
