import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string({
      message: "نام دسته بندی الزامی است",
    })
    .trim()
    .min(1, "نام دسته بندی نمی‌تواند خالی باشد"),

  slug: z
    .string({
      message: "اسلاگ را وارد کنید",
    })
    .trim()
    .min(1, "اسلاگ نمی‌تواند خالی باشد")
    .toLowerCase(),

  parentCategory: z
    .string()
    .trim()
    .nullable()
    .optional(),
});