const SectionOne = () => {
  return (
  <section className="w-full py-12 mt-15 px-4 md:py-20">
    <div className=" w-[90%] max-w-[1063px] flex flex-col justify-center items-center">
    
      <div className="flex items-start gap-4 md:gap-6">
     
        <span className="flex-shrink-0 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[#ECE83A] text-[#FF5100] text-[20px] md:text-[24px] font-bold">
          1
        </span>
      
        <h2 className=" md:text-[40px] text-[56px] font-medium text-[#FF5100] leading-[1.1] tracking-tight">
        For those who build, design, sell, and elevate spaces.
        </h2>
      </div>

      <div className="ml-14 md:ml-[72px] mt-6 md:mt-10">
        <p className="text-[18px] md:text-[32px] font-normal leading-relaxed md:leading-[1.4] text-[#808080] max-w-[850px]">
        Whether you work with architects, contractors, hospitality groups,
        education, outdoor living, or commercial interiors — Tudelü gives you a
        product line that enhances every project you touch.
        </p>
      </div>

      <div className="mx-auto w-[53%] mt-10 max-w-3xl">
        <div className="border-l-4 border-[#FF5100] pl-6">
          <p className="text-[36px] font-medium text-gray-900">
            Our systems are engineered to be clean, modern, 
            and effortless to install.
          </p>
        </div>

        <div className="w-full max-w-[900px] mx-auto mt-10 px-4">
  
        <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-24">
    
          <div className="flex items-center gap-4">
            <img src="/icons/vector3.png" alt="" className="h-4 w-4 shrink-0" />
            <p className="text-[18px] md:text-[32px] font-medium">
              Beautiful to present
          </p>
          </div>

          <div className=" ml-3 flex items-center gap-4">
            <img src="/icons/vector3.png" alt="" className="h-4 w-4 shrink-0" />
            <p className="text-[18px] md:text-[32px] font-medium">
              Easy to specify
          </p>
        </div>

      </div>

      <div className=" ml-6 md:ml-40 flex items-center gap-4 mt-6">
        <img src="/icons/vector3.png" alt="" className="h-4 w-4 shrink-0" />
        <p className="text-[18px] md:text-[32px] font-medium">
          Simple to sell
        </p>
      </div>
      </div>
        
      

    </div>
    </div>
  </section>
)}
export default SectionOne 

/*

<div className="mx-auto w-[53%] mt-10 max-w-3xl border-l-4 border-[#FF5100] pl-6">
        <p className="text-[36px] font-medium text-gray-900">
          Our systems are engineered to be clean, modern, 
          and effortless to install.
        </p>

        <div className="w-full max-w-[900px] mx-auto mt-10 px-4">
  
        <div className="flex flex-col md:flex-row md:justify-between gap-8 md:gap-24">
    
          { Item 1 }
          <div className="flex items-center gap-4">
            <img src="/icons/vector3.png" alt="" className="h-4 w-4 shrink-0" />
            <p className="text-[20px] md:text-[32px] font-medium">
              Beautiful to present
          </p>
          </div>

          { Item 2}
          <div className=" flex items-center gap-4">
            <img src="/icons/vector3.png" alt="" className="h-4 w-4 shrink-0" />
            <p className="text-[20px] md:text-[32px] font-medium">
              Easy to specify
          </p>
        </div>

      </div>

      { Item 3 (debajo, como en Figma mobile) }
      <div className="md:ml-40 flex items-center gap-4 mt-6">
        <img src="/icons/vector3.png" alt="" className="h-4 w-4 shrink-0" />
        <p className="text-[20px] md:text-[32px] font-medium">
          Simple to sell
        </p>
      </div>
      </div>

*/