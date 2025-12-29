import TitlesSections from './titles_sections/TitlesSections'
import Box from './box_busines_verification/Box'
import {ButtonPage} from './buttons/ButtonsSections'


const BusinesVerification = () => {
    return (
        <section className="w-full max-w-5xl mx-auto px-6 py-8">
            <TitlesSections section="Section 6 of 7" title="Busines Verification "/>

            {/* Input */}
            <div className="mt-8">
                <label className="block mb-2 text-base font-medium text-gray-900">
                    Business License Number (if applicable)
                </label>

                <input
                    type="text"
                    placeholder="ID-999-XXXX"
                    className="
                    w-full
                    h-12
                    rounded-md
                    border
                  border-gray-200
                    px-4
                  text-gray-900
                  placeholder-gray-400
                    focus:outline-none
                    focus:ring-2
                  focus:ring-orange-200
                    "
                />
            </div>
            <div className='mt-10'>
              <Box width="732px" height="224px"/>
              <Box width="732px" height="200px"/>
            </div>
          <ButtonPage/>
          
        </section>
    )
}
export default BusinesVerification