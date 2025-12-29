const SelectField = ({ label }) => {
  return (
    <div className="w-full">
      <label className="block mb-2 text-[14px] md:text-[16px] font-medium text-[#0F172A]">
        {label}
      </label>

      <select
        className="
          w-full
          h-12
          rounded-lg
          border
          border-[#E2E8F0]
          bg-white
          px-4
          text-[14px]
          text-[#94A3B8]
        "
      >
        <option>select option</option>
      </select>
    </div>
  )
}
export default SelectField