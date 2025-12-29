'use client'
import Inputs from './inputs/Inputs'
import Selects from './inputs/Selects'
import {ButtonPage} from './buttons/ButtonsSections'
import TitleSections from './titles_sections/TitlesSections'
import { Minus } from "lucide-react";

import Link from "next/link"

const FormSectionOne = () => {
    <TitleSections title="Company Information" section="Section 1 of 7
    "/>

    return (
        <section className="p-4">
            <p className="text-[16px] text-[#FF5100]">Section 1 of 7</p>
            <h1 className="text-[48px] text-[#000000] font-medium">Company Information</h1>
        
            <div className="space-y-6">
                
                <Inputs label=" Company name" placeholder="Acme Arch Solutions" type="text" />
                <Selects label="Business Type" option="select option"/>
                <Inputs label=" Website URL" placeholder="https://www.company.com" type="text" />
                
                <div className='block md:hidden'>
                    <p className='text=[#000000] font-light text-[14px]'>Primary Contact</p>
                    <Inputs label=" Name " placeholder="Full name" type="text" />
                    <Inputs label="Position" placeholder="Position" type="text" />
                    <Inputs label="Email" placeholder="Email address" type="text" />

                </div>

                <Minus className="w-full text-gray-300" />

                <div className='flex w-[75%] flex-col md:flex-row gap-20'>
                    
                    <div className='mb-6 flex-1 flex flex-col'>
                        <Inputs label="Street address" placeholder="Street" type="text" />
                        <div className='flex flex-1 w-full'>
                            <Selects label="City" option="City" />
                            <Selects label="State" option="State" />
                        </div>
                    </div>

                    <div className='flex flex-1 flex-col'>
                        <Inputs label=" ZIP" placeholder="ZIP" type="text" />
                        <Inputs label="Country" placeholder="Country" type="text" />
                    </div>
                </div>

            </div>
           <ButtonPage/>
        </section>
    )
}
export default FormSectionOne

/*
 <section className="p-4">
            <div className='mb-6 flex flex-col w-[40%]'>
                    <Inputs label="Street address" placeholder="Street" type="text" />
                    <div className='flex flex-1 w-full'>
                        <Selects label="City" option="City" />
                        <Selects label="State" option="State" />
                    </div>
                </div>
                    <Inputs label=" ZIP" placeholder="ZIP" type="text" />
                    <Inputs label="Street address" placeholder="Street" type="text" />

*/