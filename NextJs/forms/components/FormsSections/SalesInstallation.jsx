import SelectField from './fields_sales_installation/SelectField'
import {ButtonPage} from './buttons/ButtonsSections'
import TitleSections from './titles_sections/TitlesSections'

const SalesInstallation = () => {
    return (
        <section className="w-full max-w-300 mx-auto px-6 ">
            <TitleSections title="Sales & Installation" section="Section 4 of 7"/>

            <div className="space-y-6">
                <SelectField label="Do you offer installation services?" />
                <SelectField label="Do you have a showroom or display area?" />
                <SelectField label="Estimated number of projects per month using Tudelü products" />

                <div className="pt-4">
                    <p className="text-[16px] font-medium text-[#0F172A]">
                        What percentage of your business is:
                    </p>
                </div>
            </div>

            <ButtonPage/>
        
        </section>
    )
}
export default SalesInstallation