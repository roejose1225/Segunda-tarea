import TitleSections from './titles_sections/TitlesSections'
import {ButtonPage} from './buttons/ButtonsSections'

const FinalsDetails = () => {
    return (
        <section>
            <TitleSections section="Section 7 of 7" title="Fina details" />

            <div className="space-y-6 mb-10 pl-10 w-full">
                <div>
                    <label className=" text-[14px] md:text-[20px] font-medium text-[#000000]">
                        Which geographic areas do you serve?
                    </label>
                    <textarea
                    className="w-[90%] resize-none h-32 rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>

                <div>
                    <label className="text-[14px] md:text-[20px] font-medium block mb-2 text-[#000000]">
                        Anything else we should know?
                    </label>
                    <textarea
                    className="w-[90%] resize-none h-48 rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                </div>


                <div className="mb-12 rounded-[33px] bg-[#FF5C1024] h-97 p-6 w-[90%]">
                    <p className="mb-4 text-[12px] font-medium text-[#FF5C10]">
                        Agreement
                    </p>

                    <div className="flex gap-3 mb-6">
                        <input
                        type="checkbox"
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-500"/>
                            <p className="text-[18px] font-medium text-gray-700">
                                By submitting this application, you confirm that all information
                                provided is accurate and that you are authorized to apply on behalf
                                of your company.
                            </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900">
                                Signature
                            </label>
                            <input
                            type="text"
                            placeholder="Type Full Name"
                            className="w-full bg-[#FFFFFF] rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"/>
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-900">
                                Date
                            </label>
                            <input
                            type="date"
                            className="w-full bg-[#FFFFFF] rounded-lg border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"/>
                        </div>
                    </div>
                </div>
            </div>
            
            <ButtonPage/>
            
        </section>
    )
}
export default FinalsDetails