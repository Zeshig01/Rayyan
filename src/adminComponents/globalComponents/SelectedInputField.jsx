const SelectedInputField = ({ label, name, value, onChange, className, options }) => {
  return (
    <div className="flex flex-col space-y-2">
      {label && <label className="text-white  2xl:text-xl">{label}</label>}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className={`bg-white text-gray-900 text-lg 2xl:text-xl px-2 py-2.5 2xl:py-4 rounded-md focus:outline-none ${className}`}
      >
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectedInputField;
