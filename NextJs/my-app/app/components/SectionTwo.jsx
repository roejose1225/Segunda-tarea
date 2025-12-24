const SectionTwo = () => {
    const items = [
    "Showrooms and installer-sellers",
    "Outdoor living retailers",
    "Hospitality and facility suppliers",
    "Design-build firms",
    "Awning and shade companies",
    "Contractors",
    "Architectural reps",
    "International resellers",
  ];
    return (
    <section className="w-full py-20">

        <div className="mx-auto flex items-center leading-tight gap-2 w-[90%]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-300 text-[24px] text-[#FF5100] font-medium">
            2
          </span>
          <h2 className=" text-[40px] font-medium text-[#FF5100]">
            Who You Are
          </h2>
        </div>
        <p className="mx-[7vw] mt-4 text-[24px] text-gray-500">
          This program is built for distributors who deliver more.
        </p>
      <div className="max-w-5xl mx-auto px-4">

  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 justify-center">
    {items.map((item, index) => (
      <div
        key={index}
        className="
          flex items-center gap-4
          rounded-lg
          bg-[#F0F0F0]
          px-6 py-4
          w-full
          text-[16px] md:text-[24px]
          font-medium
          shadow-md
          transition-all
          hover:bg-[#ECE83A]
          hover:text-white
        "
      >
        <img
          src="/icons/Vector4.png"
          alt=""
          className="w-5 h-5 shrink-0"
        />
        <span>{item}</span>
      </div>
    ))}
  </div>

  {/* TEXTO FINAL */}
  <p className="text-center mt-10 md:mt-14 text-[20px] md:text-[36px] font-semibold text-[#FF5100]">
    If you bring architectural products to the world — this is for you.
  </p>

</div>
    </section>
    )
}
export default SectionTwo




/*
<section className="w-full py-20">

        <div className="mx-auto flex items-center leading-tight gap-2 w-[90%]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-300 text-[24px] text-[#FF5100] font-medium">
            2
          </span>
          <h2 className=" text-[40px] font-medium text-[#FF5100]">
            Who You Are
          </h2>
        </div>
        <p className="mx-[7vw] mt-4 text-[24px] text-gray-500">
          This program is built for distributors who deliver more.
        </p>
      <div className=" max-w-5xl mx-auto ">
        
        <div className="md:mt-10 md:grid grid-cols-[repeat(2,min-content)] gap-8 justify-center">
          {items.map((item) => (
            <div
              key={item}
              className="
               flex
               rounded-lg
               bg-[#F0F0F0]
                px-15 py-3
                mt-4
                w-[100%]
                font-medium
                text-[24px]
                shadow-md
                hover:bg-[#ECE83A]
                hover:text-[#FFFFFF]
                transition-all
              "
            >
              <img src="/icons/Vector4.png" alt="" />
              <span className="ml-4 font-medium">{item}</span>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-[36px] font-semibold text-[#FF5100]">
          If you bring architectural products to the world — this is for you.
        </p>
      </div>
    </section>
*/