
import { useState } from "react";
import { FaEye, FaEyeSlash  } from "react-icons/fa";

const InputField = ({ label, type = "text", placeholder, value, onChange, name, className }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === "password";


  return (
    <div className="flex flex-col space-y-2 relative">
      {label && <label className="text-white 2xl:text-xl font-medium">{label}</label>}

      <input
        type={isPasswordType && showPassword ? "text" : type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`bg-white text-gray-900 2xl:text-xl px-4 py-2.5 2xl:py-4 rounded-md focus:outline-none placeholder-gray-500 ${className}`}
      />

      {/* Eye Icon Toggle */}
      {isPasswordType && (
        <div className="absolute right-4 top-10 2xl:top-[44px] cursor-pointer text-gray-600"
          onClick={() => setShowPassword((prev) => !prev)}
        >
          {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
        </div>
      )}
    </div>
  );
};

export default InputField;
