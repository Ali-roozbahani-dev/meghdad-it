import EditProduct from "@/components/panel/admin/editProduct/EditProduct";
import { Id } from "@/types";
import { FaRegEdit } from "react-icons/fa";

interface RouteParams {
  params: Promise<{ productId: Id;}>;
}

export default async function ProductsPage({params}: RouteParams){
    const { productId } = await params;

    return (
        <>
        <h1 className="mt-6 mb-10 text-[25px] font-bold flex">
            <FaRegEdit className="me-2 text-[30px]"/>
            <span>ویرایش محصول</span>
        </h1>
        <EditProduct productId={productId} />
        </>
    )
}