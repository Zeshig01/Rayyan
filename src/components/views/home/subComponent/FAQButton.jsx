import clsx from "clsx";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import PropTypes from "prop-types";
const FAQButton = ({ question, isOpen, onClick }) => {
  return (<>
    <button onClick={onClick} className={clsx("w-full px-4 py-2 2xl:py-4 text-left rounded-xl cursor-pointer  transition-all duration-300 font-bold flex justify-between items-center",
      {
        " text-[#60CACB]": isOpen,
        " text-white border-gray-300": !isOpen,
      }
    )}
    >
      {question}
      {isOpen ? (
        <FaChevronUp className="text-sm text-[#FF5196]" />
      ) : (
        <FaChevronDown className="text-sm " />
      )}
    </button>
  </>
  );
};
FAQButton.propTypes = {
  question: PropTypes.string.isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default FAQButton;
