const DateInput = ({ label, name, value, onChange, className }) => {
  return (
    <div className="flex flex-col space-y-2">
      {label && <label className="text-white 2xl:text-xl font-sm">{label}</label>}
      <input
        type="date"
        name={name}
        value={value}
        onChange={onChange}
        className={`bg-white text-gray-900 2xl:text-xl px-4 py-2.5 2xl:py-4 rounded-md focus:outline-none placeholder-gray-500 ${className}`}
      />
    </div>
  );
};

export default DateInput;
