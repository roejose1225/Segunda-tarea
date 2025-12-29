const Inputs = ({label, placeholder, type}) => {

    return (
        <div className="p-3">
                    <label className="block text-[20px] font-medium mb-1">
                       {label}
                    </label>
                    <input
                        type={type}
                        placeholder={placeholder}
                        className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"/>
        </div>
    )
}
export default Inputs

