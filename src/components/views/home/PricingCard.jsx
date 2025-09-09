import ButtonGradient from "../../globalComponents/ButtonGradient";
import { motion as Motion } from "framer-motion";
import { IoCheckmarkDone } from "react-icons/io5";
import { Link } from "react-router-dom";
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const PricingCard = ({ month, label, price, title, features, buttonText }) => {
  return (
    <Motion.div className="p-12 flex flex-col  border border-[var(--primar)] rounded-lg h-full" variants={containerVariants}>
      <div className="flex items-center justify-between gap-8 mb-4">
        <span className=" text-2xl xl:text-4xl font-semibold font-mono">{label}</span>
      </div>

      <div className="p-2 flex flex-col flex-grow">
        <h3 className="text-5xl font-bold">{price}<span className="text-base xl:text-xl">{month}</span></h3>
        <h3 className="text-xl  mt-6">{title}</h3>

        <div className="mt-8 space-y-10 flex-grow">
          {features.map((feature, index) => (
            <Motion.p key={index} className="flex items-center gap-2 text-lg xl:text-xl" variants={itemVariants} whileHover={{ x: 5 }} > <span className="text-2xl"><IoCheckmarkDone/></span> {feature}</Motion.p>
          ))}
        </div>

        <div className="mt-12">
                      <Link to="/login">
          <ButtonGradient text={buttonText}  />
          </Link>
        </div>
      </div>
    </Motion.div>
  );
};

export default PricingCard;
