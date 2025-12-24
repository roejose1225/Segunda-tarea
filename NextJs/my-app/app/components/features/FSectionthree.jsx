import { isContext } from 'vm'
import Featsec from './FeatSecThree'

const FSectionthree = () => {
    return (
    <section className='w-full py-16 flex flex-col items-center'>
      <div className="flex flex-col items-center justify-center px-4 mb-20">
      {/* Contenedor de las frases en naranja */}
        <div className="flex  flex-col md:flex-row md:justify-between  gap-2 md:gap-4 text-[#FF5100] font-bold text-[24px] md:text-[40px] uppercase tracking-tighter text-center leading-tight mb-8">
    
          <span className="block md:text-[32px] text-[18px] font-light text-[#FF5100]">All Engineered</span>
    
          <span className="block md:text-[32px] text-[18px] mt-4 text-[#FF5100] font-light">All Customizable</span>
          
          <span className="block md:text-[32px] text-[18px] font-light w-full text-[#FF5100] md:max-w-none">
            All easy to present <br className="hidden md:block" /> 
            and easier to sell
          </span>
        </div>

      </div>

      <div className=" w-full max-w-5xl  md:bg-[#FF7A30] rounded-[60px] md:p-20 text-white">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
          Why Distributors Choose <br /> Tudelü
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {Featsec.map(({title,description,icon}, index,) => (
            <div key={index} className="flex items-start gap-4">
              <img src={icon} alt="" />
              
              <div>
                <h3 className="text-[24px] text-[#000000] font-medium mb-2 leading-tight">
                  {title}
                </h3>
                <p className="text-[#000000] font-light text-[20px] leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
      </div>
      
    </section>
    )
}
export default FSectionthree

/*
<div className="max-w-6xl text-center mb-12">
            <div className="flex dm:flex-col flex-col  gap-4 text-[#FF5C10E8] font-bold text-[32px] uppercase tracking-wider mb-2">
                
              <span>All Engineered</span>
               
              <span>All Customizable</span>
              <span className=" ">All easy to present <br/> and easier to sell</span>
            </div>
        <p className="text-[#ECE83A] text-[24px] font-medium">
          BECAUSE PREMIUM PRODUCTS CREATE PREMIUM OPPORTUNITIES.
        </p>
      </div>

*/