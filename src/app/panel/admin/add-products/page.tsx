import AddProduct from "@/components/panel/admin/addProduct/AddProduct";
import { MdOutlineAddCircleOutline } from "react-icons/md";

export default function AddProductsPage() {
  return (
    <>
      <h1 className="mt-6 mb-10 text-[25px] font-bold flex">
        <MdOutlineAddCircleOutline className="me-2 text-[30px]" />
        <span>افزودن محصول</span>
      </h1>
      <AddProduct />
    </>
  );
}
