import { z } from "zod";

export const serverProductSchema = z.object({
  title: z
    .string({
      message: "Product title is required",
    })
    .trim()
    .min(3, "Product title must be at least 3 characters")
    .max(100, "Product title must not exceed 100 characters"),

  model: z
    .string()
    .trim()
    .min(3, "Product model must be at least 3 characters")
    .max(100, "Product model must not exceed 100 characters")
    .optional(),

  category: z
  .string()
  .regex(
    /^[0-9a-fA-F]{24}$/,
    "Category id is invalid"
  ),   

  review: z
  .string()
  .trim()
  .optional(),

  images: z
    .array(
      z.object({
        id: z.string(),
        url: z.string().min(1),
      })
    )
    .min(1, "At least one image is required"),

  minPrice: z.number().nonnegative(),

  colors: z
    .array(
      z.object({
        colorName: z
          .string()
          .min(1, "Color name is required"),

        hex: z
          .string()
          .regex(
            /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
            "Invalid HEX color format"
          ),

        price: z
          .number()
          .min(0, "Price cannot be negative"),

        stock: z
          .number()
          .min(0, "Stock cannot be negative"),
      })
    )
    .min(1, "At least one color is required"),

  fullSpecifications: z
    .array(
      z.object({
        title: z
          .string()
          .min(1, "Specification title is required"),

        items: z
          .array(
            z.object({
              key: z
                .string()
                .min(1, "Specification key is required"),

              value: z
                .string()
                .min(1, "Specification value is required"),
            })
          )
          .min(1, "At least one specification item is required"),
      })
    )
    .optional()
    .default([]),
});