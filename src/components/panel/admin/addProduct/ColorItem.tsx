import {
  Field,  
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { InputGroup,} from "@/components/ui/input-group"
import { Input } from "@/components/ui/input"
import { TiDelete } from "react-icons/ti";
import { UseFieldArrayRemove, useFormContext } from "react-hook-form";
import ErrorField from "./ErrorField";
import { ProductFormInput } from "@/types/productFormT";

interface PropsT{
    index: number;
    removeColor: UseFieldArrayRemove;
    groupCount: number;
}

export default function ColorItem({index , removeColor , groupCount}: PropsT){
    const {register, formState : {errors}} = useFormContext<ProductFormInput>()

    const colorNameError = errors.colors?.[index]?.colorName?.message
    const hexError = errors.colors?.[index]?.hex?.message
    const priceError = errors.colors?.[index]?.price?.message
    const stockError = errors.colors?.[index]?.stock?.message
    

    return (        
        <div className="w-1/3 p-5 relative">
            {groupCount != 1 &&
            <button 
            className={"absolute left-2 top-0 z-10"} 
            onClick={()=>removeColor(index)}>
                <TiDelete size={"35px"} color="#f91c54"/>
            </button>
            }
            <FieldGroup className={"shadow-[0_0_5px_5px_#f0f0f0] p-3 rounded-lg"}>
                <div className="flex w-full">
                    <Field >
                        <FieldLabel htmlFor="colorName">نام رنگ</FieldLabel>
                        <InputGroup className={`h-auto`}>
                        <Input
                            aria-invalid={!!colorNameError}
                            {...register(`colors.${index}.colorName`)}
                            id={"colorName"}
                            type="text"                    
                            placeholder={"مثال : سبز , زرد , قرمز"}                        
                        />         
                        </InputGroup> 
                        {colorNameError && <ErrorField className="text-[14px]" message={colorNameError}/>}       
                    </Field>
                    <div className="w-20 ps-5">
                        <FieldLabel className={"mb-1"} htmlFor="hex">کد رنگ</FieldLabel>                
                        <Input
                            aria-invalid={!!hexError}
                            {...register(`colors.${index}.hex`)}
                            className={`w-10 h-10 p-1 mb-1 rounded-none`}
                            id={"hex"}
                            type="color"
                            min={0}                        
                        />
                        {hexError && <p className="text-[11px] text-red-500">{hexError}</p>}                           
                    </div>
                </div>                
                    
                <div className="flex w-full">
                    <Field className={"flex-2 pe-4"}>
                        <FieldLabel htmlFor="price">قیمت</FieldLabel>
                        <InputGroup className="h-auto">
                        <Input
                            aria-invalid={!!priceError}                            
                            placeholder={"مبلغ به تومان"}
                            id={"price"}
                            {...register(`colors.${index}.price`)}
                            type="text"
                                                    
                        />         
                        </InputGroup> 
                        {priceError && <ErrorField className="text-[14px]" message={priceError}/>}        
                    </Field>
                    <Field className={"flex-1"}>
                        <FieldLabel htmlFor="stock">موجودی</FieldLabel>
                        <InputGroup className="h-auto">
                        <Input
                            aria-invalid={!!stockError}                            
                            {...register(`colors.${index}.stock`)}
                            id={"stock"}
                            placeholder={"تعداد"}
                            type="text"
                                                    
                        />         
                        </InputGroup>   
                        {stockError && <ErrorField className="text-[14px]" message={stockError}/>}      
                    </Field>  
                </div>
            </FieldGroup>
        </div>             
    )
} 