import FSectionthree from '@/app/components/features/FSectionthree'

const SectionThree = () => {
    return (
    <section>
     <div className="mx-auto flex items-center leading-tight gap-2 w-[90%]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-300  text-[#FF5100] text-[24px] font-medium">
            3
          </span>
          <h2 className=" text-[40px] font-medium text-[#FF5100]">
            What You Can Offer
          </h2>
        </div>
        <p className="mx-[7vw] text-[24px]">A complete modern architectural line.</p>
      <div className="mx-auto max-w-6xl py-5 px-4">

  <div
    className="
      mt-10
      grid
      grid-cols-1
      md:grid-cols-2
      gap-y-10
      gap-x-12
      justify-center
    "
  >
    {/* CARD */}
    <div>
      <div
        className="
          mb-3
          w-full
          h-[300px]
          md:w-[500px]
          md:h-[586px]
          rounded-2xl
          bg-[#CDD5DB]
          overflow-hidden
        "
      >
        <img
          src="#"
          alt="Canopies"
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="mb-2 text-[20px] md:text-[32px] font-medium uppercase text-black">
        Canopies
      </h3>

      <p className="max-w-sm text-[16px] md:text-[24px] font-light text-black leading-relaxed">
        Clean lines. Custom sizes. Integrated lighting. Architectural add-ons.
      </p>
    </div>

    {/* CARD */}
    <div>
      <div
        className="
          mb-3
          w-full
          h-[300px]
          md:w-[500px]
          md:h-[586px]
          rounded-2xl
          bg-[#CDD5DB]
          overflow-hidden
        "
      >
        <img
          src="#"
          alt="Pergolas"
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="mb-2 text-[20px] md:text-[32px] font-medium uppercase text-black">
        Pergolas
      </h3>

      <p className="max-w-sm text-[16px] md:text-[24px] font-light text-black leading-relaxed">
        Modern beams. Louvers. Lighting. Premium outdoor structures.
      </p>
    </div>

    {/* CARD */}
    <div>
      <div
        className="
          mb-3
          w-full
          h-[300px]
          md:w-[500px]
          md:h-[586px]
          rounded-2xl
          bg-[#CDD5DB]
          overflow-hidden
        "
      >
        <img
          src="/images/image2.png"
          alt="Partition Walls"
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="mb-2 text-[20px] md:text-[32px] font-medium uppercase text-black">
        Partition Walls
      </h3>

      <p className="max-w-sm text-[16px] md:text-[24px] font-light text-black leading-relaxed">
        Smooth glide. Zero wobble. A luxury interior experience.
      </p>
    </div>

    {/* CARD */}
    <div>
      <div
        className="
          mb-3
          w-full
          h-[300px]
          md:w-[500px]
          md:h-[586px]
          rounded-2xl
          bg-[#CDD5DB]
          overflow-hidden
        "
      >
        <img
          src="#"
          alt="Partition Walls"
          className="h-full w-full object-cover"
        />
      </div>

      <h3 className="mb-2 text-[24px] md:text-[32px] font-medium uppercase text-black">
        Partition Walls
      </h3>

      <p className="max-w-sm text-[16px] md:text-[24px] font-light text-black leading-relaxed">
        Smooth glide. Zero wobble. A luxury interior experience.
      </p>
    </div>
  </div>
</div>

    <FSectionthree />
    </section>
  )
}
export default SectionThree


/*
<div className=" mx-auto max-w-6xl py-5">
        <div className=" 
          mt-10
          grid
          grid-cols-[min-content]
          sm:grid-cols-[repeat(2,min-content)]
          gap-y-8
          gap-x-12
          justify-center">
          <div>
            <div className="mb-3 h-[586px] w-[500px] rounded-2xl bg-[#CDD5DB]">
                <img src="#" alt="Pergolas" className="h-[554px] rounded-2xl object-cover" />
            </div>

            <h3 className="mb-3 text-[32px] font-medium uppercase text-[#000000]">
              Canopies
            </h3>

            <p className="max-w-sm font-light text-[24px] text-[#000000] leading-relaxed">
              Clean lines. Custom sizes. Integrated lighting. Architectural add-ons.
            </p>
          </div>
        
          <div>
            <div className="mb-3 h-[586px] w-[500px] rounded-2xl bg-[#CDD5DB]">
              <img src="#" alt="Pergolas" className="h-[554px] rounded-2xl object-cover" />
            </div>

            <h3 className="mb-3 text-[32px] font-medium uppercase text-black">
              Pergolas
            </h3>

            <p className="max-w-sm font-light text-[24px] text-[#000000] leading-relaxed">
              Modern beams. Louvers. Lighting. Premium outdoor structures.
            </p>
          </div>

          <div className="mt-5">
            <div className="mb-3 h-[586px] w-[500px] rounded-2xl bg-[#CDD5DB]">
              <img src="/images/image2.png" alt="Pergolas" className="h-[586px] rounded-2xl object-cover" />
            </div>

            <h3 className="mb-2 text-[32px] font-medium uppercase text-black">
              PARTITION WALLS
            </h3>

            <p className="max-w-sm font-light text-[24px] text-[#000000] leading-relaxed">
              Smooth glide. Zero wobble. A luxury interior experience.
            </p>
          </div>
        
          <div className="mt-5">
            <div className="mb-3 h-[586px] w-[500px] rounded-2xl bg-[#CDD5DB]">
              <img src="#" alt="Pergolas" className="h-[586px] rounded-2xl object-cover" />
            </div>

            <h3 className="mb-2 text-[32px] font-medium uppercase text-black">
              PARTITION WALLS
            </h3>

            <p className="max-w-sm font-light text-[24px] text-[#000000] leading-relaxed">
              Smooth glide. Zero wobble. A luxury interior experience.
            </p>
          </div>
        
        </div>
      </div>

*/