'use client'

export const ButtonPage = ({url}) => {
  
  return (
        <div className="flex justify-center md:justify-end gap-10 mx-10 mt-30 px-10 py-5">                    
          
          <button className=" p-4 rounded-md border text-gray-600 hover:bg-gray-50">
              Cancel
          </button>

          <button className="p-4 rounded-[14px] bg-[#FF5100] text-white  font-medium text-[14px]">
            NEXT SECTION
          </button>

        </div>
  )
}