"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Plus } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import SpecificationGroup from "./SpecificationGroup";
import { ProductFormInput } from "@/types/productFormT";

export default function SpecificationsInputs() {
  const { control } = useFormContext<ProductFormInput>();

  const {
    fields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: "fullSpecifications",
  });

  const addGroup = () => {
    append({
      title: "",
      items: [
        {
          key: "",          
          value: "",
        },
      ],
    });
  };

  return (
    <div className="my-10">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className={"font-bold text-[25px]"}>
            مشخصات محصول
          </CardTitle>

          <Button
            type="button"
            variant="outline"
            onClick={addGroup}
          >
            <Plus />
            افزودن گروه
          </Button>
        </CardHeader>

        <CardContent className="space-y-6">
          {fields.map((field, index) => (
            <SpecificationGroup
              key={field.id}
              groupIndex={index}
              removeGroup={remove}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}