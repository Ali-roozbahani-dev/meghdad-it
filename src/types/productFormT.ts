import { productSchema } from "@/lib/ProductSchema";
import z from "zod";


export type ProductFormInput = z.input<typeof productSchema>;
export type ProductFormOutput = z.output<typeof productSchema>;