import { Id } from "./id";

export interface UserClient{
    _id: string;
    userName: string;
    email: string;
    role: "user" | "admin";
    createdAt: string;
}

export interface UserServer extends Omit<UserClient, "_id"> {
  _id: Id;  
  password: string;  
}

export interface AdminUsersList{
    success: boolean;
    usersList: UserClient[];
    total: number;
}