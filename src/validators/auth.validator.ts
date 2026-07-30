import z, { email } from "zod";

export const SignupSchema = {
  body: z
    .object({
      name: z.string().min(2, "name must be at least 2 characters"),
      username: z
        .string()
        .min(3, "username must be at least 3 characters")
        .max(20, "username must be at most 20 characters"),
      email: z.string().email("invalid email"),
      password: z.string().min(6, "password must be at least 6 characters"),
      confirmPassword: z
        .string()
        .min(6, "confirm password must be at least 6 characters"),
      gender: z.enum(["MALE", "FEMALE"], "gender must be MALE or FEMALE"),
      phone: z.string().regex(/^\+?\d{7,15}$/, "invalid phone number"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "passwords do not match",
      path: ["confirmPassword"],
    }),
};

export const verifyEmailSchema = {
  body: z.object({
    otp: z.string().length(6, "otp must be 6 digits"),
    email: z.string().email("invalid email"),
  }),
};
export const logInSchema = {
  body: z.object({
    email: z.email("invalid email"),
    password: z.string().min(6, "password must be at least 6 characters"),
  }),
};

export type ISignUp = z.infer<typeof SignupSchema.body>;
export type IVerifyEmail = z.infer<typeof verifyEmailSchema.body>;
export type ILogin = z.infer<typeof logInSchema.body>;
