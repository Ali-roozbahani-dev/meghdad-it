import LoginForm from "@/components/formPages/LoginForm";
import styles from "@/styles/loginPage.module.css"
import Image from "next/image";
import Link from "next/link";


export default function LoginPage(){

    return (
        <div className={styles.formContainer}>
            <div className="w-full">
              <Image src={"/logo.svg"} width={180} height={100} className="mx-auto mb-6" alt="logo"/>
            </div>
            <div className={styles.formCard}>
                <h1>ورود به مقداد آی تی</h1>
                <LoginForm />                
                <p className={styles.registerP}>
                <span>کاربر جدید هستید؟</span> 
                <Link href={"/auth/register/step1"} className={`text-[rgb(28,162,189)] text-[14px] hover:text-[#353535] ${styles.linkStyle}`}>
                ثبت نام در مقداد آی تی
                </Link>
                </p>
            </div>
        </div>
    ) 
}