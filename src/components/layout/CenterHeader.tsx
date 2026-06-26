"use client"
import styles from "@/styles/header.module.css"
import Link from "next/link";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import Image from "next/image";
import { useAuth } from "@/hooks/get/useAuth";

export default function CenterHeader(){
  const {data : user , isPending , error} = useAuth();

    return (
        <div className={styles.centerHeader}>
          <Link href={"/cart"} className={styles.cartLink}>
            <div>
              <span>0</span>
              <HiOutlineShoppingBag size={"25px"}/>          
            </div>
            <span className="text-[15px]">سبد خرید</span>
          </Link>

          {user ?
          <Link className={styles.panelLink} href={"/panel"}>پنل کاربری</Link> :
          <div className={styles.loginBtn}>
            <Link href={"/auth/login"}>
              <Image src={"/login.png"} alt="logo" width={17} height={17} ></Image>            
              <span>ورود .</span>
            </Link>
            <Link href={"/auth/register/step1"}>ثبت نام</Link>
          </div>
        }


          <div className={styles.searchField}>
            <input 
            type="search" 
            className="focus:outline-0 placeholder:text-[13px]" 
            name="search" 
            id="search" 
            placeholder="محصول مورد نظر را جستجو کنید ..."/>
            <button>
              <CiSearch size={"28px"} />
            </button>
          </div>

          <Link href={'/'}>
              <Image src={"/logo.svg"} alt="logo" width={180} height={180}></Image> 
          </Link>
        </div>
    )
}