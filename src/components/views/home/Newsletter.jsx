// import { motion as Motion } from "framer-motion";
// import image from "../../../constraints/ImageConfig";
// import { FaCheck } from "react-icons/fa";
// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.2,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: {
//       duration: 0.6,
//       ease: "easeOut",
//     },
//   },
// };

// const Newsletter = () => {
//   return (
//     <div className="text-white bg-gradient-to-r bg-[var(--webBackground)] py-14 w-full max-w-[1440px] mx-auto">
//       <Motion.div className="flex flex-col md:flex-row w-[90%] md:w-[80%] mx-auto items-center space-y-10" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}      >
//         {/* Globe Image */}
//         <Motion.div className="flex justify-center md:w-[30%]" variants={itemVariants}        >
//           <div className="md:w-full w-1/2">
//             <Motion.img src={image.globeB} alt="Bitcoin Globe" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} />
//           </div>
//         </Motion.div>

//         {/* Newsletter Content */}
//         <Motion.div className="bg-[var(--webBackground)] text-white p-6 md:p-10 rounded-lg w-full md:w-[70%] space-y-4 flex-1 md:mr-20" variants={itemVariants}        >
//           <Motion.p className="text-xs 2xl:text-2xl font-semibold uppercase tracking-wide" variants={itemVariants}          >
//             Start Now
//           </Motion.p>
//           <Motion.h2 className="text-3xl md:text-4xl 2xl:text-5xl font-bold leading-tight" variants={itemVariants}          >
//             Sign up to learn more
//           </Motion.h2>
//           <Motion.p className="text-sm 2xl:text-xl leading-relaxed" variants={itemVariants}          >
//             Join <span className="font-medium">Prediction Web</span> and gain access to
//             exclusive AI-driven trading insights, real-time market analysis, and
//             smart risk management strategies.
//           </Motion.p>

//           {/* List Items */}
//           <Motion.ul className="space-y-3 2xl:space-y-6 text-sm 2xl:text-xl" variants={containerVariants} initial="hidden" animate="visible"          >
//             {[
//               "Get accurate AI-powered predictions",
//               "Receive real-time buy/sell signals",
//               "Stay ahead with market trend alerts",
//               "Learn expert trading strategies",
//             ].map((item, index) => (
//               <Motion.li key={index} className="flex items-center gap-2" variants={itemVariants} whileHover={{ x: 5 }}  >
//                 <FaCheck className="text-[#464646] text-lg flex-shrink-0" />
//                 <span>{item}</span>
//               </Motion.li>
//             ))}
//           </Motion.ul>

//           {/* Email Input & Button */}
//           <Motion.div className="flex overflow-hidden rounded border border-white max-w-md mt-6" variants={itemVariants}          >
//             <Motion.input type="email" placeholder="Enter your email" className="flex-grow px-4 py-2 bg-white text-black placeholder-gray-500 focus:outline-none rounded-l" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} />
//             <Motion.button className="bg-[var(--webBackground)] -ml-20 text-white px-6 py-2 font-semibold hover:bg-white hover:text-black transition" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}            >
//               Subscribe
//             </Motion.button>
//           </Motion.div>
//         </Motion.div>
//       </Motion.div>
//     </div>
//   );
// };

// export default Newsletter;


import { motion as Motion } from "framer-motion";
import image from "../../../constraints/ImageConfig";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";
import { endpoints } from "../../../constraints/apiConfig";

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

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      await axios.post(endpoints.subscribeNewsletter, {
        email,
      });

      setSuccess(true);
      setEmail("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="text-white bg-gradient-to-r bg-[var(--webBackground)] py-14 w-full max-w-[1440px] mx-auto">
      <Motion.div
        className="flex flex-col md:flex-row w-[90%] md:w-[80%] mx-auto items-center space-y-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Globe Image */}
        <Motion.div className="flex justify-center md:w-[30%]" variants={itemVariants}>
          <div className="md:w-full w-1/2">
            <Motion.img
              src={image.globeB}
              alt="Bitcoin Globe"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </Motion.div>

        {/* Newsletter Content */}
        <Motion.div
          className="bg-[var(--webBackground)] text-white p-6 md:p-10 rounded-lg w-full md:w-[70%] space-y-4 flex-1 md:mr-20"
          variants={itemVariants}
        >
          <Motion.p
            className="text-xs 2xl:text-2xl font-semibold uppercase tracking-wide"
            variants={itemVariants}
          >
            Start Now
          </Motion.p>
          <Motion.h2
            className="text-3xl md:text-4xl 2xl:text-5xl font-bold leading-tight"
            variants={itemVariants}
          >
            Sign up to learn more
          </Motion.h2>
          <Motion.p className="text-sm 2xl:text-xl leading-relaxed" variants={itemVariants}>
            Join <span className="font-medium">PredictionWeb</span> and gain access to
            exclusive AI-driven trading insights, real-time market analysis, and
            smart risk management strategies.
          </Motion.p>

          {/* List Items */}
          <Motion.ul
            className="space-y-3 2xl:space-y-6 text-sm 2xl:text-xl"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              "Get accurate AI-powered predictions",
              "Receive real-time buy/sell signals",
              "Stay ahead with market trend alerts",
              "Learn expert trading strategies",
            ].map((item, index) => (
              <Motion.li
                key={index}
                className="flex items-center gap-2"
                variants={itemVariants}
                whileHover={{ x: 5 }}
              >
                <FaCheck className="text-[#464646] text-lg flex-shrink-0" />
                <span>{item}</span>
              </Motion.li>
            ))}
          </Motion.ul>

          {/* Email Input & Button */}
          <Motion.div className="flex flex-col max-w-md mt-6" variants={itemVariants}>
            <div className="flex overflow-hidden rounded border border-white">
              <Motion.input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-4 py-2 bg-white text-black placeholder-gray-500 focus:outline-none rounded-l"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting}
              />
              <Motion.button
                className="bg-[var(--webBackground)] text-white px-6 py-2 font-semibold hover:bg-white hover:text-black transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </Motion.button>
            </div>
            {error && (
              <Motion.p
                className="text-red-500 text-sm mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {error}
              </Motion.p>
            )}
            {success && (
              <Motion.p
                className="text-green-500 text-sm mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                Successfully subscribed!
              </Motion.p>
            )}
          </Motion.div>
        </Motion.div>
      </Motion.div>
    </div>
  );
};

export default Newsletter;