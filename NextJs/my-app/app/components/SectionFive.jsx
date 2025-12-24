const SectionFive = () => {
    const benefits = [
        "Installation and technical support",
        "Distributor pricing",
        "Access to new products and updates",
        "Product catalogs",
        "Priority quoting",
        "Spec sheets and CAD files",
        "Sales tools and marketing assets",
    ];

    return (
    <section className="bg-white py-12 font-sans max-w-6xl mx-auto">
      
    <div className=" border-t border-[#FF7A30] w-full mb-2"></div>

      <div className="flex items-center gap-4 mb-10">
        <span className="bg-[#ECE83A] text-[#FF5100] w-8 h-8 rounded-full flex items-center justify-center font-medium text-[24px] shrink-0">
          5
        </span>
        <h2 className="text-[#FF5100] text-3xl md:text-4xl font-medium uppercase tracking-tighter">
          Everything You Need to Succeed
        </h2>
      </div>

        <div className=" w-[1063px] mx-auto">
          <div className="lg:col-span-5 ml-3 w-[50%] flex items-stretch gap-6">
            <div className="w-[6px] bg-[#D9ED3E] shrink-0"></div>
              <h3 className="text-[32px] md:text-4xl font-medium leading-[1.1] text-black   tracking-tight ml-1">
               Your success becomes our collaboration.
              </h3>
          </div>
          
          <div className="mt-15 ml-3">
          {benefits.map((item, index) => (
            <div key={index} className="flex items-center mt-5 gap-3">
              <img src='/icons/Check.png' className="text-[#D9ED3E] w-6 h-6 shrink-0" strokeWidth={2.5} />
             <span className="text-black text-lg md:text-xl font-bold tracking-tight">
               {item}
             </span>
            </div>
          ))}
          </div>
        </div>

      <div className="lg:col-span-7 space-y-4 mt-10">

          <div className=" mx-auto mt-20 rounded-[40px] bg-slate-200 h-[586px] w-[1000px] flex             items-center justify-center">
            <span className="text-slate-400 font-medium">Imagen</span>
        </div>

      <div className="mt-25 max-w-4xl mx-auto flex flex-col items-center">
    
        <h2 className="text-center text-[48px] md:text-6xl font-medium text-black leading-tight tracking-tight mb-8">
          Ready to become a Tudelü <br /> 
          Distributor?
        </h2>

        <p className="text-center md:text-3xl text-gray-700 font-light max-w-2xl mb-12 leading-relaxed">
          Bring modern architecture to your market <br className="hidden md:block" /> 
          with a product line engineered to impress.
        </p>

        <div className="relative group">
          <button className="bg-[#FF5100] mt-20 max-w-[256px] max-h-[64px] text-[#ECE83A] font-medium text-[24px] px-12 py-4 rounded-xl shadow-lg hover:bg-[#e66d2b] transition-colors uppercase text-center">
            Apply Now
          </button>
          
          <div className="hidden lg:block absolute top-1/2 left-full w-64 h-[1px] bg-black -z-10 ml-0"></div>
        </div>
      </div>
      </div>
    </section>
    )
}
export default SectionFive

/*
<div className="justify-center grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 flex gap-4">
                <div className="w-[6px] h-full bg-[#D9ED3E] shrink-0"></div>
                <h3 className="text-[32px] md:text-4xl font-medium leading-[1.1] text-black tracking-tight ml-4">
                Your success becomes our collaboration.
                </h3>
            </div>
        </div>

*/