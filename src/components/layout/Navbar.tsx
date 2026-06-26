import NavbarItem from "./NavbarItem";


export default function Navbar(){

    return (
        <nav className="flex justify-between">
            <div className="w-[6.5px] h-[6.5px] bg-[#fd1454] inline-block me-2.5 mt-1.5"></div>
            <ul className="flex flex-1 justify-between items-center">
                <NavbarItem title={"کامپیوتر و قطعات"}/>
                <NavbarItem title={"لپ تاپ و قطعات"}/>
                <NavbarItem title={"موبایل و گجت"}/>
                <NavbarItem title={"تبلت"}/>
                <NavbarItem title={"اداری"}/>
                <NavbarItem title={"شبکه و سرور"}/>
                <NavbarItem title={"کنسول بازی"}/>
                <NavbarItem title={"دوربین و جانبی"}/>
                <NavbarItem title={"کاپیوتر آماده"}/>
                <NavbarItem title={"لوازم خانگی"}/>
                <NavbarItem title={"زیبایی و سلامت"}/>
                <NavbarItem title={"ابزار و خودرو"}/>
            </ul>
            <div className="w-[6.5px] h-[6.5px] bg-[#0b7fe0] inline-block ms-3 mt-1.5"></div>
        </nav>
    )
}