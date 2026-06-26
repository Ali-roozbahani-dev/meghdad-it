import UserDetail from "@/components/panel/admin/dashboard/UserDetail";
import { AiOutlineDashboard } from "react-icons/ai";


export default function AdminPanel(){

    return (
        <div>
            <h1 className="mt-6 mb-10 text-[25px] font-bold flex">
                <AiOutlineDashboard className="me-2 text-[30px]"/>
                <span>داشبورد</span>
            </h1>    
            <UserDetail />
        </div>
    )
}  