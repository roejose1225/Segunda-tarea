import StepsRouter from '../Steps'
import TitlesSections from './titles_sections/TitlesSections'
import {ButtonPage} from './buttons/ButtonsSections'

const Business = () => {
    const markets = [
  "Residential", "Commercial", "Government/ Institutional",
  "Hospitality", "Education", "Retail / Rollout",
  "Healthcare", "Outdoor living", "Other (specify)"
  ];

    return (
      <section className="min-w-full p-4 ">
          
          <TitlesSections section="Section 2 of 7" title="About your business"  />
          
          <div className="flex gap-4 w-full px-8">

              <div className="flex-1 w-full">
                <label className="block text-[20px] font-medium text-gray-900 mb-2">
                  Time in Business
                </label>
                <select className="px-2 py-4 outline-none block w-full 
                rounded-lg bg-[#D1D5DC]">
                  <option>Select option</option>
                </select>
              </div>

              <div className="flex-1 w-full">
                <label className="block text-[20px] font-medium text-gray-900 mb-2">
                  Time in Business
                </label>
                <select className=" outline-none bg-[#D1D5DC] px-2 py-4 rounded-lg block w-full">
                  <option>Select option</option>
                </select>
              </div>
          </div>

          <div className="w-full mt-10 px-8">
            <label className="block text-[16px] font-medium text-gray-700 mb-6">
             <p className='text-[20px] font-light'>Markets served (Select all that apply)</p>
            </label>

            <div className="grid md:grid-cols-3 grid-cols-2 gap-12 w-full">
              {markets.map((market, index) => (
                <div 
                  key={index}
                  className="group flex items-center w-full py-3 border border-gray-200 rounded-md px-4 bg-white hover:border-purple-400 hover:bg-purple-50/30 cursor-pointer transition-all shadow-sm">
                    
                    <span className="ml-3 text-[15px] text-gray-600 font-medium">
                      {market}
                    </span>
                </div>
              ))}
            </div>
          </div>

          <ButtonPage/>
      </section>
    )
}
export default Business

/*
<div className="grid md:grid-cols-3 grid-cols-2 gap-12 w-full">
              {markets.map((market, index) => (
                <div 
                  key={index}
                  className="group flex items-center w-full py-3 border border-gray-200 rounded-md px-4 bg-white hover:border-purple-400 hover:bg-purple-50/30 cursor-pointer transition-all shadow-sm">
                    
                    <span className="ml-3 text-[15px] text-gray-600 font-medium">
                      {market}
                    </span>
                </div>
              ))}
            </div>

*/