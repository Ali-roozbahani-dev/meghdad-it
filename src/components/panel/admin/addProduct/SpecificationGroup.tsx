"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Trash2 } from "lucide-react";
import {
  useFieldArray,
  UseFieldArrayRemove,
  useFormContext,
} from "react-hook-form";
import ErrorField from "./ErrorField";
import { ProductFormInput } from "@/types/productFormT";


interface PropsT{
  groupIndex: number;
  removeGroup: UseFieldArrayRemove;  
}

export default function SpecificationGroup ({groupIndex , removeGroup,}: PropsT) {
  const { control, register , formState : {errors}} = useFormContext<ProductFormInput>();

  const titleError = errors?.fullSpecifications?.[groupIndex]?.title?.message
  const keyError = errors?.fullSpecifications?.[groupIndex]?.items?.[groupIndex]?.key?.message
  const valueError = errors?.fullSpecifications?.[groupIndex]?.items?.[groupIndex]?.value?.message

  const {
    fields,
    append,
    remove,
  } = useFieldArray({
    control,
    name: `fullSpecifications.${groupIndex}.items`,
  });

  return (
    <Card>
      <CardHeader className="flex flex-row  gap-3">
        <div className="flex-1">
          <Input
            aria-invalid={!!titleError}
            {...register(
              `fullSpecifications.${groupIndex}.title`
            )}
            placeholder="عنوان گروه (مثلاً نمایشگر)"
          />
          {titleError && <ErrorField className="mt-2"  message={titleError}/>}
        </div>

        <Button
          type="button"
          variant="destructive"
          disabled={groupIndex === 0}
          onClick={() => removeGroup(groupIndex)}
        >
          حذف گروه
        </Button>
      </CardHeader>

      <CardContent className="space-y-3">
        {fields.map((field, itemIndex) => {
          const keyError =
            errors?.fullSpecifications?.[groupIndex]?.items?.[itemIndex]?.key?.message;

          const valueError =
            errors?.fullSpecifications?.[groupIndex]?.items?.[itemIndex]?.value?.message;

        return (
          <div
            key={field.id}
            className="grid grid-cols-[1fr_1fr_auto] gap-3"
          >
            <div>
              <Input
                aria-invalid={!!keyError}
                {...register(
                  `fullSpecifications.${groupIndex}.items.${itemIndex}.key`
                )}
                placeholder="عنوان ویژگی"
              />
              {keyError && <ErrorField className="mt-2"  message={keyError}/>}
            </div>

            <div>
              <Input
                aria-invalid={!!valueError}
                {...register(
                  `fullSpecifications.${groupIndex}.items.${itemIndex}.value`
                )}
                placeholder="مقدار"
              />
              {valueError && <ErrorField className="mt-2"  message={valueError}/>}
            </div>           


            <Button
              type="button"
              size="icon"
              variant="outline"
              disabled={fields.length === 1}
              onClick={() => remove(itemIndex)}
            >
              <Trash2 />
            </Button>
          </div>          
        )
        })}

        <Button
          type="button"
          variant="secondary"
          onClick={() =>
            append({
              key: "",              
              value: "",
            })
          }
        >
          <Plus />
          افزودن ویژگی
        </Button>
      </CardContent>
    </Card>
  );
}