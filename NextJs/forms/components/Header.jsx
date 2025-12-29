import Image from "next/image";
import Link from 'next/link';

const Header = () => {
    return (
        <header className="flex justify-between bg-[#F2F2F2] p-6.75">
            <div className="flex items-center gap-2 text-[27px] font-medium text-[#FF5100]">
                <Image
                    src="/icons/tudelu.png"
                    alt="Tudelu logo"
                    width={28}
                    height={34}
                    priority
                />
                <h1>Tudelü</h1>            
            </div>

            <nav className="hidden px-7 md:flex gap-4 font-bold items-center  text-[14px]">
                <select defaultValue="Closure">
                    <option value = "Closure" >Closure</option>
                </select>
                <select defaultValue="canopies">
                    <option value="Private">Private</option>
                </select>
                <select defaultValue="canopies">
                    <option value="Mute">Mute</option>
                </select>
                <div className=" bg-[#00000078] w-px h-8"></div>
                <Link href=''>About</Link>
                <Link href=''>Team</Link>
                <Link href=''>Contact</Link>
                <Link className="text-[#FF5100]" href=''>Distribution</Link>
            </nav>
            {/*Responsive design of the nav */}
            <div className="md:hidden flex flex-col justify-center gap-1.5 cursor-pointer">
              <div className="w-8.25 h-1 bg-black"></div>
              <div className="w-8.25 h-1 bg-black"></div>
            </div>
        </header>
    )
}
export default Header