import Blog from "../common/Blog";
import Contact from "../common/Contact";

export default function Header(){
  return(
    <header className="bg-[#333] flex items-center justify-between px-6 py-4 border-b border-gray-200">
      <Blog />
      <Contact />
    </header>
  )
}