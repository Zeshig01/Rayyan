import { motion as Motion } from "framer-motion";
import images from "../../../constraints/ImageConfig";
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren", 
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
      duration: 0.5,
      ease: "easeOut",
    },
  },
};
const formVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const UserSign = () => {
  return (
    <Motion.div
      className="relative py-28 text-white ] w-full 2xl:min-h-[45rem]"
      style={{
        backgroundImage: `url(${images.bgSign})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }} // Trigger when 20% of component is in view
    >
      <div className="text-center grid items-center h-full max-w-[1440px] mx-auto">
        <Motion.div
          className="md:space-y-10 space-y-8 w-[90%] md:w-[70%] m-auto"
          variants={containerVariants}
        >
          <Motion.h2
            className="text-xl md:text-5xl font-bold"
            variants={itemVariants}
          >
            Trusted by 10 Millions+ Users.
          </Motion.h2>
          <Motion.p
            className="text-sm md:text-3xl leading-8 md:leading-12 font-semibold"
            variants={itemVariants}
          >
            Build your crypto portfolio on CryptoTrader in seconds and gain
            AI-driven insights for smarter trading. Stay ahead with real-time
            predictions and advanced market analysis.
          </Motion.p>
          <Motion.div
            className="flex mx-auto my-4 overflow-hidden rounded border border-white max-w-md 2xl:max-w-2xl mt-6 2xl:mt-20"
            variants={formVariants}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-4 py-2 bg-white text-black placeholder-gray-500 focus:outline-none rounded-l"
            />
            <button className="bg-[var(--webBackground)] rounded-lg -ml-20 text-white px-6 py-3 font-semibold hover:bg-gray-950 hover:text-white cursor-pointer transition">
              Sign Up
            </button>
          </Motion.div>
        </Motion.div>
      </div>
    </Motion.div>
  );
};

export default UserSign;