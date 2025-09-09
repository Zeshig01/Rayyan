const ButtonPrimary = ({ text, onClick, className, icon: Icon }) => {
  return (
    <button
      className={`bg-[#60cacb] text-[#202f3b] 2xl:text-2xl font-bold px-6 2xl:px-8 py-2 2xl:py-3 rounded-md hover:bg-[#4fa9a9] transition duration-300 flex items-center ${className}`}
      onClick={onClick}
    >
      {Icon && <Icon className="mr-2" />} {/* Icon sirf tab show hoga jab provide hoga */}
      {text}
    </button>
  );
};

export default ButtonPrimary;
