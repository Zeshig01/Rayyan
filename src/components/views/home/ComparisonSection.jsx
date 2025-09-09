import { motion as Motion } from "framer-motion";
import { containerVariants, itemVariants } from "../../../constraints/variants"
import ComparisonTable from "./subComponent/ComparisonTable";

const ComparisonSection = () => {
  return (
    <Motion.div
      className="py-10 mb-6 md:mb-12 w-full max-w-[1440px] mx-auto md:w-[90%]"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Motion.div
        className="text-center mb-8 w-[90%] md:w-[70%] mx-auto"
        variants={itemVariants}
      >
        <h2 className="text-lg md:text-5xl font-semibold drop-shadow-lg md:leading-[4.5rem]">
          Why Choose Us?
        </h2>
        <p className="text-xs sm:text-base md:text-lg mt-2">
          We focus on ergonomics and meeting you where you work.
        </p>
        <p className="text-xs sm:text-base md:text-lg mt-1">
          It's only a keystroke away.
        </p>
      </Motion.div>

      <ComparisonTable/>

    </Motion.div>
  )
}

export default ComparisonSection
