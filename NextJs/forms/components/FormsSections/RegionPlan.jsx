import SelectField from './fields_sales_installation/SelectField'
import {ButtonPage} from './buttons/ButtonsSections'

const RegionPlan = () => {
    return (
       
        <section className="w-full max-w-300 mx-auto px-6">
      
            <span className="text-[14px] font-medium text-[#FF5100]">
                Section 5 of 7
            </span>

            <h1 className="mt-2 mb-10 text-[14px] md:text-[48px] font-medium text-black">
                Region & Plan
            </h1>

      
            <div className="space-y-8">
        
                <div>
                    <label className="block mb-2 text-[16px] font-medium text-[#0F172A]">
                        Which geographic areas do you serve?
                    </label>

                    <textarea
                        placeholder="Ej. Northeast US, Florida, UAE..."
                        className="
                            w-full
                            h-24
                            resize-none
                            rounded-lg
                            border
                          border-[#E2E8F0]
                            px-4
                            py-3
                            text-[14px]
                          text-[#0F172A]
                          placeholder:text-[#94A3B8]
                            focus:outline-none
                            focus:ring-2
                            "
                        />
                </div>

        
                <SelectField label="Are you interested in regional exclusivity?" />

        
                <div className='w-[60%] md:mx-0 mx-auto'>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <SelectField label="Local" />
                        <SelectField label="Regional" />
                        <SelectField label="National" />
                        <SelectField label="International" />
                    </div>
                </div>
            </div>
            
            <ButtonPage/>


        </section>
    )
}
export default RegionPlan