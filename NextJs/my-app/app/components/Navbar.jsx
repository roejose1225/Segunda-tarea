import Link from "next/link"

const Navbar = () => {
  return (
    <nav className="bg-stone-100 w-full flex justify-center">
        <div className="w-[90%] flex justify-between pb-[27px] pt-[27px]">
            <div className="flex items-center gap-4">
            <img src="/icons/tudelu.png" className="h-15 -w-15 md:h-10" alt="" />
            <span className="text-[38px] font-medium text-[#FF5100] tracking-tighter">
              Tudelü<span className="text-xs align-bottom">®</span>
            </span>
            </div>

            <div className="hidden md:flex flex gap-4 font-bold items-center  text-[14px]">
                <select defaultValue="Closure">
                    <option value = "Closure" >Closure</option>
                </select>
                <select defaultValue="canopies">
                    <option value="Private">Private</option>
                </select>
                <select defaultValue="canopies">
                    <option value="Mute">Mute</option>
                </select>
                <img src="/icons/vector1.png" className="h-8" alt="icono" />
                <Link href=''>About</Link>
                <Link href=''>Team</Link>
                <Link href=''>Contact</Link>
                <Link href=''>Distribution</Link>
            </div>

            <div className="md:hidden flex flex-col justify-center gap-1.5 cursor-pointer">
              <div className="w-8.25 h-1 bg-black"></div>
              <div className="w-8.25 h-1 bg-black"></div>
            </div>
            
        </div>
        
    </nav>
  )
}
export default Navbar