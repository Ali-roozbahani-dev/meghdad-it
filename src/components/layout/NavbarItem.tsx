import { FaChevronDown } from "react-icons/fa6";
import styles from "@/styles/header.module.css"


export default function NavbarItem({title}: {title: string}){

    return (
        <li className={`${styles.navbarItem}
         after:content-[""] after:absolute after:left-0
         after:right-0 after:bottom-0 after:h-0.5 after:bg-[#f91c54]
         after:hidden hover:after:block text-[rgb(35,35,35)] hover:text-[#f91c54]`}>
            <span className="text-[13px]">{title}</span>
        <FaChevronDown size={"8px"}/>
        </li>
    )
}