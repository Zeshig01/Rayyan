import { motion as Motion } from "framer-motion";
import images from "../../../constraints/ImageConfig";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const Coins = () => {
  const coins = [
    { src: images.coinxy, alt: "Coinxy" },
    { src: images.bittorent, alt: "Bittorent" },
    { src: images.brand, alt: "Brand" },
    { src: images.currency, alt: "Currency" },
    { src: images.vs, alt: "VS" },
    { src: images.bitmax, alt: "Bitmax" },
    { src: images.target, alt: "Target" },
    { src: images.modern, alt: "Modern" },
    { src: images.classic, alt: "Classic" },
    { src: images.upshot, alt: "Upshot" },
  ];

  return (
    <div className="py-12 2xl:py-24 bg-[var(--webBackground)] w-full max-w-[1440px] mx-auto">
      <Motion.div
        className="w-[85%] md:w-[85%] mx-auto py-4 space-y-14"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Motion.div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center justify-center"
          variants={containerVariants}
        >
          {coins.map((coin, index) => (
            <Motion.div
              key={index}
              className="flex justify-center items-center"
              variants={itemVariants}
            >
              <img
                src={coin.src}
                alt={coin.alt}
                className="w-[70%] h-auto transition-transform duration-600 hover:scale-120"
              />
            </Motion.div>
          ))}
        </Motion.div>
      </Motion.div>
    </div>
  );
};

export default Coins;
