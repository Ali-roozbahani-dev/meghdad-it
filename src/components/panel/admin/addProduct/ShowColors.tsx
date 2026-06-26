import { useFieldArray, useFormContext } from "react-hook-form";
import ColorItem from "./ColorItem";
import { FaPlus } from "react-icons/fa";
import { ProductFormInput } from "@/types/productFormT";



export default function ShowColors() {
  const { control } = useFormContext<ProductFormInput>();
  
    const {
      fields,
      append,
      remove,
    } = useFieldArray({
      control,
      name: "colors",
    });

    const addGroup = () => {
    append({
      colorName : "",
      hex : "",
      price: "",
      stock: ""
    });
  };

  return (
    <>
    <div className="p-5 my-4 border rounded-lg">
      <h1 className="text-[25px] font-bold">رنگ ها</h1>
      <div className="flex  flex-wrap w-full">
        {fields.map((item,index)=> (
          <ColorItem key={item.id} index={index} removeColor={remove} groupCount={fields.length}/>  
        ))}
        <div className="p-5 w-1/3 self-center">
          <button 
          onClick={addGroup}
          type="button"
          className="shadow-[0_0_5px_5px_#f0f0f0]
           hover:bg-[#eef5ff] flex justify-center
            items-center w-max me-auto h-full p-3 rounded-lg"
          ><FaPlus size={"45px"} color="#83c0f4"/>
          </button>   
        </div>
      </div>
    </div>      
    </>    
  );
}
