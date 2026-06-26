"use client";

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import TiptapEditor from "./ReviewInp";
import ShowColors from "./ShowColors";
import SpecificationsInputs from "./SpecificationsInputs";
import { ImagesInput } from "./ImagesInput";
import { Button } from "@/components/ui/button";
import { productSchema } from "@/lib/ProductSchema";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ErrorField from "./ErrorField";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import CategorySelect from "./CategorySelects";
import { useEffect } from "react";
import { AdminProductList, CategoryT, ProductClientT, ProductT } from "@/types";
import { ProductFormInput, ProductFormOutput } from "@/types/productFormT";
import { useRouter } from "next/navigation";


interface PropsField{
  initialData?: ProductT | null;
  categories: CategoryT[];  
}


export function ProductForm({initialData = null , categories}: PropsField) { 
  const router = useRouter()    
  const isEdit = !!initialData 
  const queryClient = useQueryClient()   
  const methods = useForm<ProductFormInput, unknown , ProductFormOutput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      title: "",
      review: "",
      category: initialData?.category?._id || "",
      images: [],
      colors: [
        {
          colorName: "",
          hex: "",
          price: "",
          stock: "",
        },
      ],
      fullSpecifications: [
        {
          title: "",
          items: [
            {
              key: "",
              value: "",
            },
          ],
        },
      ],
    },
  });
  
  useEffect(() => {
  if (!initialData) return;

  methods.reset({
    title: initialData.title || "",
    model: initialData.model || "",
    review: initialData.review || "",
    category: initialData.category?._id || "",
    images: initialData.images || [],
    colors: initialData.colors.map(color => ({
      ...color,
      price: String(color.price),
      stock: String(color.stock),
    })),
    fullSpecifications: initialData.fullSpecifications || [],
  });
}, [initialData]);

  

  const { errors } = methods.formState;

  const addProductMutation = useMutation({
    mutationFn: async (data: ProductFormOutput) => {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("model", data.model ?? "");
      formData.append("category", data.category ?? "");
      formData.append("review", data.review ?? "");
      formData.append("colors", JSON.stringify(data.colors));
      formData.append(
        "fullSpecifications",
        JSON.stringify(data.fullSpecifications),
      );
      const existingImages = data.images.filter(
        (img): img is { id: string; url: string } =>
          "url" in img
      );

      formData.append(
        "existingImages",
        JSON.stringify(existingImages)
      );

      data.images
      .filter((img): img is { id: string; file: File } => "file" in img)
      .forEach((img) => {
        formData.append("images", img.file);
      });

      if(isEdit){
        const res = await axios.patch<{product: ProductClientT}>(`/api/products/${initialData._id}`, formData);
        return res.data.product
      }else{
        const res = await axios.post<{product: ProductClientT}>("/api/products", formData);
        return res.data.product
      }

    },
    onSuccess: (updatedPro: ProductClientT) => {
      if(isEdit){          
        queryClient.setQueriesData(
          { queryKey: ["adminProducts"] },
          (old: AdminProductList | undefined) => {
            if (!old) return old;

            return {
              ...old,
              products: old.products.map((item) =>
                item._id === updatedPro._id
                  ? updatedPro
                  : item
              ),
            };
          }
        );
        toast.success("تغییرات ذخیره شد") 
        router.push("/panel/admin/products")

      }else{
        toast.success("محصول با موفقیت ثبت شد")
        methods.reset();
      }
      
    },
    onError: () => {
      toast.error("خطایی رخ داد");
    },
  });

  const addProductHandler = (data: ProductFormOutput) => {     
    addProductMutation.mutate(data);
  };


  return (
    <FormProvider {...methods}>
      <form noValidate onSubmit={methods.handleSubmit(addProductHandler)}>
        <FieldGroup className="w-full mb-8">
          <Field>
            <FieldLabel htmlFor="title">عنوان محصول</FieldLabel>
            <InputGroup className={`h-auto`}>
              <InputGroupInput
                aria-invalid={!!errors.title}
                {...methods.register("title")}
                id="title"
                placeholder="Enter your name"
              />
            </InputGroup>
            {errors.title?.message && <ErrorField message={errors.title.message} />}
          </Field>
          <Field>
            <FieldLabel htmlFor="model">مدل محصول</FieldLabel>
            <InputGroup className="h-auto">
              <InputGroupInput
                aria-invalid={!!errors.model}
                {...methods.register("model")}
                id="model"
                placeholder="Enter your name"
              />
            </InputGroup>
            {errors.model?.message && <ErrorField message={errors.model.message} />}
          </Field>
          <CategorySelect categories={categories} />
          <ShowColors />
          <SpecificationsInputs />
          <h1 className="text-[25px] font-bold">توضیحات</h1>
          <TiptapEditor />
          <h1 className="text-[25px] mt-2 font-bold">تصاویر</h1>
          <ImagesInput />
        </FieldGroup>
        <Button
        className={"w-full py-6"}
        disabled={addProductMutation.isPending} 
        type={"submit"}>
          {isEdit ?
          "ویرایش محصول" :
          "اضافه کردن محصول"
          }
        </Button>
      </form>
    </FormProvider>
  );
}
