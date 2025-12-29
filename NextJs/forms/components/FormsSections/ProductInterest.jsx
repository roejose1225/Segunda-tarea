import { customerGroup, buttonStyles, tudeluProducts } from './groups/GroupsProducts'
import {ButtonPage} from './buttons/ButtonsSections'

const ProductInterest = () => {
    
    return (
        <section>
            <div className="p-4 ml-7">
                <p className="text-[#FF5100] text-[16px] font-medium">Section 3 of 7</p>
                <h1 className="text-[32px] font-medium">Product interest</h1>
            </div>

            <div className="p-4 ">
                <p>Which Tudelü products are you interested in distributing?</p>

                <div className="flex flex-wrap gap-4 mt-7 ">
                    {tudeluProducts.map((text, index) => (
                        <label key={index} className = {buttonStyles}>
                            <input type="checkbox" className="h-4 w-4 text-orange-500"/>

                            <span className="text-[20px] font-light">
                                {text}
                            </span>
                        </label>
                    ))}
                </div>

                <div className="mt-5 text-[24px] font-light">
                    <p>Do you currently sell similar products?</p>

                    <div className="flex justify-center gap-13 p-2 mt-10">
                        <button className=" w-[256px] max-w-[256px] py-8 px-4 font-normal text-[14px] border-[#E2E8F0] border-2 rounded-[14px]">Yes</button>
                        <button className=" w-[256px] max-w-[256px] py-8 px-4 font-normal text-[14px] border-[#E2E8F0] border-2 rounded-[14px]">No</button>
                    </div>
                </div>

                <div className="mt-5 text-[24px] font-light">
                    <p>Which customer groups do you typically sell to?</p>

                    <div className="md:flex justify-center flex-wrap gap-4 mt-7 grid [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
                        {customerGroup.map((groups,index) => ( 
                            <label key={index}  className = {buttonStyles}>
                                <input type="checkbox" className="h-4 w-4 text-orange-500"/>
                                <span className="text-[20px] font-light">
                                    {groups}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
            
            <ButtonPage/>

        </section>
    )
}
export default ProductInterest

/*

 <div className="grid md:grid-cols-4  gap-4 mt-7">
                    {tudeluProducts.map((text, index) => (
                        <label key={index} className = {buttonStyles}>
                            <input type="checkbox" className="h-4 w-4 text-orange-500"/>

                            <span className="text-[20px] font-light">
                                {text}
                            </span>
                        </label>
                    ))}
                </div>




                <div className="grid grid-cols-4 gap-4 mt-7">
                        {customerGroup.map((groups,index) => (
                            <label key={index} className = {buttonStyles}>
                            <input type="checkbox" className="h-4 w-4 text-orange-500"/>

                            <span className="text-[20px] font-light">
                                {groups}
                            </span>
                        </label>
                        ))}
                    </div>
*/