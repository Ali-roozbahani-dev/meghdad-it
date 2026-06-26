import styles from "@/styles/register.module.css"
import Image from "next/image";
import Link from "next/link";
import RegisterFormStep1 from "@/components/formPages/RegisterFormStep1";

export default function RegisterPage(){

    return (
        <div className={styles.formContainer}>
            <div className="w-full">
              <Image src={"/logo.svg"} width={180} height={100} className="mx-auto mb-6" alt="logo"/>
            </div>
            <div className={styles.formCard}>
                <h1>ثبت نام در مقداد آی تی</h1>
                <RegisterFormStep1 />                
                <div className={styles.gradientLine}></div>
                <p className={styles.loginP}>
                <span>قبلا در مقداد آی تی ثبت نام کرده اید؟</span> 
                <Link href={"/auth/login"} className={`text-[rgb(28,162,189)] text-[14px] hover:text-[#353535] ${styles.linkStyle}`}>
                وارد شوید
                </Link>
                </p>
            </div>
        </div>
    )
}