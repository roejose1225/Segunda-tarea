const Selects = ({label,option, width}) => {
    return (
        <div className="p-3 w-full">
            <label className="block text-[20px] text-[#000000] font-medium mb-1">
                {label}
            </label>
            <select className="w-full border rounded-md px-4 py-2 focus:outline-none">
                <option>{option}</option>
            </select>
        </div>
    )
}
export default Selects

/*
<div className="p-3">
            <label className="block text-[20px] text-[#000000] font-medium mb-1">
                {label}
            </label>
            <input
                type="text"
                placeholder="Acme Arch Solutions"
                className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
        </div>

*/