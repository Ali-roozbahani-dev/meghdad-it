import Navbar from "./Navbar"
import DesktopTopHeader from "./DesktopTopHeader"
import CenterHeader from "./CenterHeader"



export default function Header() {
  return (
    <header className="w-full bg-white border-b">
      <DesktopTopHeader />
      <div className="container-1">
        <CenterHeader />
        <Navbar />
      </div>
    </header>
  )
}