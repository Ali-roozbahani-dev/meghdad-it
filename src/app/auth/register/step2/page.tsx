import styles from "@/styles/register.module.css"
import Image from "next/image";
import { LuArrowBigLeft } from "react-icons/lu";
import Link from "next/link";
import RegisterFormStep2 from "@/components/formPages/RegisterFormStep2";

export default function PasswordForm(){

return (
    <div className={styles.formContainer}>
        <div className="w-full">
            <Image src={"/logo.svg"} width={180} height={100} className="mx-auto mb-6" alt="logo"/>
        </div>
        <div className={styles.formCard}>
            <div className={styles.backStep}>
                <Link href={"/auth/register/step1"}>بازگشت به مرحله قبل</Link>
                <LuArrowBigLeft />
            </div>
            <RegisterFormStep2 />                
        </div>
    </div>
)
}