import PropTypes from "prop-types";
import { useState } from "react";

const ButtonGradient = ({ 
  text, 
  onClick, 
  className, 
  icon, 
  variant = "primary" // Add variant prop
}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
    onClick();
  };

  // Base classes that remain the same for both variants
  const baseClasses = "flex items-center justify-center cursor-pointer gap-2 font-semibold font-mono py-2.5 px-7 rounded-lg transition-all duration-300";

  // Variant-specific classes
  const variantClasses = variant === "primary" ? 
    {
      normal: "bg-white text-[#070F2B] border ",
      hover: "hover:bg-[#070F2B] hover:text-white shadow shadow-white",
      active: "bg-[#070F2B] text-white"
    } : 
    {
      normal: "bg-[#070F2B] text-white border border-[#2D336B] shadow shadow-white",
      hover: "hover:bg-white hover:text-[#070F2B] hover:border hover:border-[#2D336B]",
      active: "bg-white text-[#070F2B] border border-[#2D336B]"
    };

  return (
    <button
      className={`${baseClasses} ${variantClasses.hover} ${
        isClicked ? variantClasses.active : variantClasses.normal
      } ${className}`}
      onClick={handleClick}
    >
      {text}
      {icon && <span>{icon}</span>}
    </button>
  );
};

ButtonGradient.propTypes = {
  text: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  icon: PropTypes.node,
  variant: PropTypes.oneOf(["primary", "secondary"]), // Add variant prop type
};

ButtonGradient.defaultProps = {
  onClick: () => {},
  className: "",
  icon: null,
  variant: "primary",
};

export default ButtonGradient;