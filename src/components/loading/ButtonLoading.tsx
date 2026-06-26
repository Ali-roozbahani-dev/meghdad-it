import { FaSpinner } from "react-icons/fa";

export default function ButtonLoading(){

    return(
        <div className="w-full">
            <FaSpinner size={"20px"} className="mx-auto animate-spin"/>
        </div>
    )
}