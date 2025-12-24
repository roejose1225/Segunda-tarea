import Steps from './features/FeatSecFour'

const SectionFour = () => {
    return (
    <section className="bg-white py-5 font-sans">
      <div className="max-w-6xl mx-auto w-[90%]">
        <div className="border-t border-[#FF7A30] w-full"></div>
        <div className="relative mb-20">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[#FF7A30] -z-10"></div>
            <div className="bg-white inline-flex items-center gap-3 pr-6">
              <span className="bg-[#ECE83A] text-[#FF5100] w-8 h-8 rounded-full flex items-center justify-center text-[24px]">
                4
              </span>
              <h2 className="text-[#FF5100] text-[40px] font-medium uppercase   tracking-tighter">
                HOW IT WORKS
              </h2>
            </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-[1px] bg-black/20 -z-10"></div>

          {Steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              
              <div className="bg-white shadow-[0_10px_30px_rgba(0,0,0,0.1)] rounded-2xl p-6 mb-6 w-[240px] h-[176px] flex items-center justify-center border border-gray-50 relative">
                <div className="
                text-[#FF7A30]
                text-[48px]
                font-medium
                border-4
                border-[#FF5C10]
                rounded-2xl 
                w-[152px] 
                h-[128px] 
                flex 
                items-center 
                justify-center 
                hover:bg-[#FF5C1080] 
                hover:text-[#FFFFFF]"
                >
                  {step.number}
                </div>
              </div>

              <h3 className="text-[24px] font-medium text-black mb-2 uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-gray-600 text-[16px] max-w-[200px] leading-snug">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-2xl font-bold text-black max-w-2xl mx-auto leading-tight">
            Use your own team or subcontractors <br className="hidden md:block" /> — we support both.
          </p>
        </div>
      </div>
    </section>
    )
}

export default SectionFour

/*
<span className="text-[#FF7A30] text-[48px] font-medium">
                    {step.number}
                  </span>
*/