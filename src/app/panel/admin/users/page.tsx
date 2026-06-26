import { UsersList } from "@/components/panel/admin/users/UsersList";
import { LuUsersRound } from "react-icons/lu";

export default function UsersPage(){

    return (
        <div className="w-full">
            <h1 className="mt-6 mb-10 text-[25px] font-bold flex">
                <LuUsersRound className="me-2 text-[30px]"/>
                <span>کاربران</span>
            </h1>            
            <UsersList />            
        </div>
    )
}