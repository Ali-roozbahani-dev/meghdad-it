import styles from "@/styles/header.module.css"
import Image from "next/image";
import Link from "next/link";

export default function DesktopTopHeader(){

    return(
        <>
        <div className={styles.desktopTopHeader}>
            <ul className="[&>li:not(:first-child)]:ps-6">
                <li 
                className="after:content-['.'] after:absolute after:-left-3 after:bottom-0.5
                 hover:text-[rgb(36,36,36)] text-[rgb(97,97,97)]">
                    <a href="/">مجله مقداد آی تی</a>
                </li>
                <li 
                className="after:content-['.'] after:absolute after:-left-3 after:bottom-0.5
                 hover:text-[rgb(36,36,36)] text-[rgb(97,97,97)]">
                    <a href="/">درباره ما</a>
                </li>
                <li 
                className="hover:text-[rgb(36,36,36)] text-[rgb(97,97,97)]">
                    <a href="/">تماس با ما</a>
                </li>
            </ul>
            <div className="">
                <Link href="tel: 02142265" className="text-[rgb(152,152,152)] hover:text-[rgb(91,91,91)] text-[14px] flex items-center">
                <div className="me-4">
                    <b className="text-[rgb(152,152,152)]">42265 - </b>
                    <span className="text-[13px]">021</span>
                </div>
                <Image src={"/headset-solid.svg"} alt="لوگوی تماس" width={25} height={20}></Image>                
                </Link>
            </div>
        </div>
        <div className={styles.divider}></div>
        </>
    )
}