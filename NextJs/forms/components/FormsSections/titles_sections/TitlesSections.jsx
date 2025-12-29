const TitleSections = ({section, title}) => {
   return (
    <div className='p-4'>
        <span className="text-[16px] font-medium text-[#FF5100]">
           {section}
        </span>

        <h1 className="mt-2 text-[48px] font-semibold text-[#000000]">
            {title}
        </h1>
        </div>
   )
}
export default TitleSections