
const RememberMeToggle = ({ rememberMe, setRememberMe }) => {
  return (
    <label className="flex items-center space-x-3 cursor-pointer">
      <div
        className={`w-10 h-5 flex items-center rounded-full p-1 transition duration-300 ${
          rememberMe ? "bg-[#4FD1C5]" : "bg-gray-500"
        }`}
        onClick={() => setRememberMe(!rememberMe)}
      >
        <div
          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 
            ${ rememberMe ? "translate-x-5" : "" }
          `}
        ></div>
      </div>
      <span>Remember me</span>
    </label>
  );
};

export default RememberMeToggle;
