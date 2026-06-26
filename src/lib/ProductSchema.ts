import { z } from "zod";

export const productSchema = z.object({
  title: z
    .string({
      message: "عنوان محصول الزامی است",
    })
    .trim()
    .min(3, "عنوان محصول باید حداقل ۳ کاراکتر باشد")
    .max(100, "عنوان محصول نباید بیشتر از 100 کاراکتر باشد"),

  model: z
    .string()
    .trim()
    .min(3, "مدل محصول باید حداقل ۳ کاراکتر باشد")
    .max(100, "مدل محصول نباید بیشتر از 100 کاراکتر باشد")
    .optional(),
  
  category: z
  .string()
  .min(1, "دسته بندی را مشخص کنید")
  .trim(), 

  images: z.array(
    z.union([
      z.object({
        id: z.string(),
        file: z.instanceof(File),
      }),
      z.object({
        id: z.string(),
        url: z.string(),
      }),
    ])
  , {
    message: "فرمت تصویر نامعتبر است",
  })
    .min(1, "حداقل یک تصویر باید انتخاب شود"),
  colors: z
    .array(
      z.object({
        colorName: z
          .string({
           message: "نام رنگ الزامی است",
          })
          .trim()
          .min(1, "نام رنگ را وارد کنید"),

        hex: z
          .string({
           message: "کد رنگ الزامی است",
          })
          .trim()
          .regex(
            /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
            "انتخاب کد"
          ),

        price: z.string().min(1, "قیمت را وارد کنید")
          .transform((v) => Number(v))
          .refine((v) => !Number.isNaN(v), {
            message: "قیمت نامعتبر است",
          })
          .refine((v) => v >= 0, {
            message: "قیمت نمی‌تواند منفی باشد",
          }),

        stock: z.string().min(1, "موجودی را وارد کنید")
          .transform((v) => Number(v))
          .refine((v) => !Number.isNaN(v), {
            message: "موجودی نامعتبر است",
          })
          .refine((v) => v >= 0, {
            message: "موجودی نمی‌تواند منفی باشد",
          }),
      })
    )
    .min(1, "حداقل یک رنگ باید ثبت شود"),

  review: z.string().trim().optional(),

  fullSpecifications: z
    .array(
      z.object({
        title: z
          .string({
           message: "عنوان مشخصات الزامی است",
          })
          .trim()
          .min(1, "عنوان مشخصات نمی‌تواند خالی باشد"),

        items: z
          .array(
            z.object({
              key: z
                .string({
                 message: "نام ویژگی الزامی است",
                })
                .trim()
                .min(1, "نام ویژگی نمی‌تواند خالی باشد"),             

              value: z
                .string({
                 message: "مقدار ویژگی الزامی است",
                })
                .trim()
                .min(1, "مقدار ویژگی نمی‌تواند خالی باشد"),
            })
          )
          .min(1, "حداقل یک ویژگی باید ثبت شود"),
      })
    )
    .default([]),
});

