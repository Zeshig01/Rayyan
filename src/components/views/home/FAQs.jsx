import { useState } from "react";
import { motion as Motion, AnimatePresence  } from "framer-motion";
import FAQButton from "./subComponent/FAQButton";
import { Skeleton } from "@mui/material";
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

const answerVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.3,
      ease: "easeIn",
    },
  },
};
const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [isLoading] = useState(false);
  const [openMarketIndex, setOpenMarketIndex] = useState(null);
  const toggleMarketFAQ = (index) => {
    setOpenMarketIndex(openMarketIndex === index ? null : index);
  };

  const faq = [
    { question: "Can I request an addition of a new token?", answer: "Yes, you can request a new token addition by submitting a request through our official platform." },
    { question: "What is blockchain technology?", answer: "Since 2018 Cryptop has strived to bring professional financial services to the world of digital assets. Leveraging the best of the team's years of experience in FinTech along with the power of blockchain technology, Nexo empowers.", },
    { question: "What is Bitcoin?", answer: "Bitcoin is a decentralized digital currency that allows peer-to-peer transactions without the need for intermediaries." },
    { question: "Who created Bitcoin?", answer: "Bitcoin was created by an unknown person or group of people using the pseudonym Satoshi Nakamoto in 2009." },
    { question: "What is cryptocurrency?", answer: "Cryptocurrency is a digital or virtual currency that uses cryptography for security and operates independently of a central authority." },
  ];

  const order = [
    { question: "How to Order cryptocurrency wallet?", answer: "You can order a cryptocurrency wallet through our official website by signing up and following the purchase instructions." },
    { question: "How does cryptocurrency wallet work?", answer: "A cryptocurrency wallet works by storing your private and public keys, enabling you to send and receive digital currencies securely." },
    { question: "How many devices can I login my Crypto account to?", answer: "You can log in to your Crypto account on up to 3 devices simultaneously for security purposes."},
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id='faqs' className="py-16 bg-[var(--webBackground)] text-white w-full max-w-[1440px] mx-auto">
      <Motion.div className="text-center" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}      >
        <h3 className="text-4xl md:text-5xl font-bold">FAQ's</h3>
      </Motion.div>
      <Motion.div
        className="w-full md:w-[80%] lg:w-[60%] mx-auto p-4" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}      >
        <Motion.h1 className="mt-10 ml-3 font-semibold text-2xl" variants={itemVariants} >
          Market
        </Motion.h1>
        <Motion.div className="mt-4 mb-8" variants={containerVariants} initial="hidden" animate="visible" >
          {isLoading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="my-8">
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="rectangular" height={60} />
              </div>
            ))
          ) : (
            faq.map((faq, index) => (
              <div key={index} className="text-white text-xl"              >
                <FAQButton className="text-white" question={faq.question} isOpen={openMarketIndex === index} onClick={() => toggleMarketFAQ(index)} />
                <AnimatePresence>
                  {openMarketIndex === index && (
                    <div className="mt-2 p-4" exit="exit" initial="hidden" animate="visible"                    >
                      <p className="font-medium">{faq.answer}</p>
                    </div>
                  )}
                </AnimatePresence>
                <hr className="my-4" />
              </div>
            ))
          )}
        </Motion.div>
        <Motion.h1 className="mt-10 ml-5 font-semibold text-2xl" variants={itemVariants}        >
          Order
        </Motion.h1>
        <Motion.div className="mt-4" variants={containerVariants} initial="hidden" animate="visible"        >
          {isLoading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="my-8">
                <Skeleton variant="text" width="60%" sx={{ bgcolor: "gray.300" }} />
                <Skeleton variant="rectangular" height={60} sx={{ bgcolor: "gray.300", marginTop: 1 }} />
              </div>
            ))
          ) : (
            order.map((faq, index) => (
              <Motion.div  key={index} className="text-white ml-3 text-xl" variants={itemVariants}              >
                <FAQButton question={faq.question} isOpen={openIndex === index} onClick={() => toggleFAQ(index)} />
                <AnimatePresence>
                  {openIndex === index && (
                    <Motion.div className="mt-2 p-4 !text-white" variants={answerVariants} initial="hidden" animate="visible" exit="exit"                    >
                      <p className="font-medium">{faq.answer}</p>
                    </Motion.div>
                  )}
                </AnimatePresence>
                <hr className="my-4" />
              </Motion.div>
            ))
          )}
        </Motion.div>
      </Motion.div>
    </div>
  );
};

export default FAQs;