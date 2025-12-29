const Box = ({width,height}) => {
    return (
        <div className=" space-y-6 flex justify-center w-full">
    
                <div className={`
                flex
                flex-col
                items-center
                justify-center
                rounded-lg
                border-2
                border-dashed
              border-gray-300
                text-center
                cursor-pointer
              
                `} style={{width, height}}>
                    <span className="text-2xl">📄</span>
                    <p className="mt-2 text-sm font-medium text-gray-900">
                        Upload insurance certificate
                    </p>
                    <p className="text-xs text-gray-400">
                        (optional but preferred)
                    </p>
                </div>


            </div>
    )
}
export default Box 