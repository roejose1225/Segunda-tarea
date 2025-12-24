const Hero = () => {
    return (
<section className="relative w-full mt-12 px-4 md:px-0 flex justify-center overflow-hidden">
  
    <div className="relative w-full max-w-[1063px] md:min-h-[408px] rounded-[8px] overflow-hidden ">
    
        <div 
            className="absolute inset-0 bg-[url('/images/image3.png')] bg-cover bg-center -z-10"
            aria-hidden="true"
        />
    
        <div className="absolute inset-0 bg-black/20 -z-10" />

        <div className="relative z-10 px-6 md:px-[70px] flex flex-col justify-center mt-10 mb-7">
            <h1 className="text-[38px] md:text-[48px] font-medium text-white leading-tight">
            Become a <br />
           Tudelü <br />
                Distributor.
            </h1>

            <p className="mt-4 font-medium text-[18px] md:text-[24px] max-w-lg text-white/90">
                Bring modern canopies, pergolas, partition walls, and architectural
                elements to your market with a system designed to sell itself.
            </p>

            <button
                className="mt-10 md:mt-15 max-w-[280px] w-full
                py-6 md:py-4 px-6
                rounded-[10px]
                bg-[#FF5100]
                 text-[#ECE83A]
                text-[12px] md:text-[18px]
                font-normal
              transition-all
                hover:bg-[#ECE83A] hover:text-white
                flex items-center justify-center gap-3"
>
                <span className="text-center leading-snug">
                    Apply to Become a <br />
                    Distributor
                </span>

                <img
                    src="/icons/Vector5.png"
                    className="w-2.5 md:w-3"
                    alt=""
                />
            </button>

        </div>
    </div>
</section>
    
    )
}
export default Hero 


/*


<button className=" flex items-center justify-center gap-1  mt-10 text-center py-6 px-4 md:px-4 md:py-2 md:mt-15 w-52 max-w-[256px] rounded-[10px] bg-[#FF5100] text-[#ECE83A] text-[12px] font-normal hover:bg-[#ECE83A] hover:text-white transition-all md:text-[18px]"> <span> Apply to Become a Distributor</span>
            <img src="/icons/Vector5.png" className='w-2.5 h-auto md:w-3 object-contain' alt="" />
            </button>

<section className="md:flex md:justify-center relative w-full mt-12 p-[20px] overflow-hidden ">
        <div
            className="
            rounded-[8px]
            mx-auto
            w-[90%]
            min-h-[400px] md:min-h-[586px]
            absolute inset-0
            bg-[url('/images/image1.png')]
            bg-cover
            bg-center
        "
        />
        <div className="absolute inset-0 bg-white/60"  />

        <div className="px-[70px] relative z-10 h-full flex flex-col justify-center">
            <h1 className="text-[80px] ml-10 font-medium text-white">
                Become a <br />
                <span className="text-[#FF5100]">Tudelü</span><br />
                Distributor.
            </h1>

            <p className="font-medium text-[24px] ml-10 max-w-lg text-white/90">
                Bring modern canopies, pergolas, partition walls, and architectural
                elements to your market with a system designed to sell itself.
            </p>

            <button className="mt-15 ml-10  max-w-[262px] h-[72px] max-h[72px] rounded-md bg-[#FF5100] px-4 py-2 text-[#ECE83A] text-[18px] font-normal hover:bg-[#ECE83A] hover:text-[#FFFFFF] transition-all">
                Apply to Become a Distributor</button>
        </div>
    </section>




    <section className=" relative w-full mt-12 pb-15 pl-[17px] pt-[25px] overflow-hidden ">
        <div
            className="
            rounded-[8px]
            mx-auto
            w-[90%]
            md:min-h-[408px]
            absolute inset-0
            bg-[url('/images/image3.png')]
            bg-cover
            bg-center
        "
        />

        <div className="px-[40px] relative z-10 h-full flex flex-col ">
            <h1 className="text-[48px] sm:text-[80px] font-medium text-white">
                Become a <br />
                <span className="sm:text-[#FF5100]">Tudelü</span><br />
                Distributor.
            </h1>

            <p className="font-medium text-[18px]  max-w-lg text-white/90">
                Bring modern canopies, pergolas, partition walls, and architectural
                elements to your market with a system designed to sell itself.
            </p>

            <button className="mt-20 max-w-[262px] h-[72px] max-h[72px] rounded-md bg-[#FF5100] px-4 py-2 text-[#ECE83A] text-[18px] font-normal hover:bg-[#ECE83A] hover:text-[#FFFFFF] transition-all">
                Apply to Become a Distributor</button>
        </div>
    </section>
*/