"use client";

import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import ErrorField from "./ErrorField";
import { useMemo } from "react";
import { TiDelete } from "react-icons/ti";
import { ProductFormInput } from "@/types/productFormT";

export function ImagesInput() {
  const { control , formState : {errors} } = useFormContext<ProductFormInput>();
  const imageError = errors?.images

  const { fields, remove, append } = useFieldArray({
    control,
    name: "images",
  });

    
  const onDrop = (acceptedFiles: File[]) => {
    const filesWithId: {id: string , file: File}[] = acceptedFiles.map((file) => ({
      id: crypto.randomUUID(),
      file,
    }));

    filesWithId.forEach((item) => append(item));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpg", ".jpeg", ".png", ".webp"],
    },
    maxFiles : 10,
    maxSize: 16 * 1024 * 1024,
    multiple : true
  });

  const preview = useMemo(() => {
    return fields.map((item) => {      
      if("file" in item){        
          return {
            id: item.id,
            previewUrl: URL.createObjectURL(item.file),
          };        
      }         
  
    return {
      id: item.id,
      previewUrl: item.url,
    };          
            
    });
  }, [fields]);

  const isArrfileError = Array.isArray(imageError);

  return (
    <>
    <div className={`border ${imageError ? "border-red-500" : ""}`}>
      <div
        {...getRootProps()}
        className={`
          flex flex-col items-center justify-center
          rounded-xl border-2 border-dashed
          p-10 text-center cursor-pointer
          transition-colors
          ${
            isDragActive
              ? "border-primary bg-primary/5"
              : "border-muted-foreground/25"
          }
        `}
      >
        <input {...getInputProps()} />

        <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />

        <h3 className="font-medium">
          تصاویر محصول را اینجا رها کنید
        </h3>

        <p className="mt-2 text-sm text-muted-foreground">
          یا برای انتخاب فایل کلیک کنید
        </p>
      </div>      

      {preview.length > 0 && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {preview.map((item,index) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg border"
            >
              <button 
              type="button" 
              onClick={()=> remove(index)}>
                <TiDelete size={"35px"} color="#f91c54"/>
              </button>
              <img
                src={item.previewUrl}
                alt={"تصویر"}
                className="aspect-square w-full object-cover"
              />
              {(isArrfileError && imageError?.[index]?.file?.message) && 
                <div className="p-2">
                <ErrorField message={imageError?.[index]?.file?.message}/>
                <p 
                className="text-[red]"
                >حجم تصویر باید کمتر از سه مگابایت باشد و با فرمت مجاز . ( jpg - jpeg - png - webp )
                </p>
                </div>
              }
            </div>
          ))}
        </div>
      )}
    </div>    
    </>
  );
}