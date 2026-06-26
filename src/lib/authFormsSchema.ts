import { z } from "zod";

export const step1Schema = z.object({
  userName: z
    .string()
    .min(3, "نام کاربری باید بیشتر از ۳ کاراکتر باشد")
    .max(15, "نام کاربری باید کمتر از ۱۵ کاراکتر باشد")
    .trim(),
  email: z
    .string()
    .min(1, "لطفاً ایمیل خود را وارد کنید")
    .email("فرمت ایمیل نامعتبر است")
    .trim(),
});

export const step2Schema = z.object({
  password: z
    .string()
    .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد")
    .max(15, "رمز عبور باید حداکثر ۱۵ کاراکتر باشد")
    .trim(),
  confirmPassword: z
    .string()
    .trim()
    .min(1, "رمز عبور باید حداقل ۶ کاراکتر باشد")
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور و تکرار آن مطابقت ندارند",
    path: ["confirmPassword"],
  });

  export const loginSchema = z.object({
  password: z
    .string()
    .min(1, "رمز عبور را وارد کنید.")     
    .trim(),
  email: z
    .string()
    .min(1, "لطفاً ایمیل خود را وارد کنید .")
    .email("ایمیل یارمز عبور نامعتبر است.")
    .trim(),
});

export const AdminEditUserSchema = z.object({
  userName: z
    .string()
    .min(3, "نام کاربری باید بیشتر از ۳ کاراکتر باشد")
    .max(15, "نام کاربری باید کمتر از ۱۵ کاراکتر باشد")
    .trim(),
  email: z
    .string()
    .min(1, "لطفاً ایمیل خود را وارد کنید")
    .email("فرمت ایمیل نامعتبر است")
    .trim(),
  role : z.enum(["admin", "user"]),  
});

