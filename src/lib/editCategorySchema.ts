import z from "zod";


export const editCategorySchema = z.object({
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
})

export const serverEditCategorySchema = z.object({
    name: z
    .string({
        message: "Category name is required",
    })
    .trim()
    .min(1, "Category name cannot be empty"),

    slug: z
    .string({
        message: "enter slug",
    })
    .trim()
    .min(1, "slug name cannot be empty")
    .toLowerCase(),
    
})

