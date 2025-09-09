import { motion as Motion } from "framer-motion";
import ButtonGradient from '../../globalComponents/ButtonGradient'
import images from '../../../constraints/ImageConfig'
import { containerVariants, itemVariants } from "../../../constraints/variants"
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <div id="home" className="relative bg-[var(--webBackground)] overflow-hidden w-full">
      <div className="absolute right-0 top-0 z-10">
        <img src={images.balls} alt="" className="w-full h-auto max-w-[200px] md:max-w-[500px] 2xl:min-w-[700px]" />
      </div>
      <div className="absolute left-0 top-0 z-10">
        <img src={images.triangles} alt="" className="w-full h-auto max-w-[200px] md:max-w-[400px] 2xl:min-w-[700px]" />
      </div>
      <div className="absolute top-2/5 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 w-full">
        <img src={images.waves} alt="" className="w-full h-auto mx-auto" />
      </div>
      <Motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative text-center space-y-6 w-[90%] md:w-[85%] py-16 z-40 lg:max-w-[1440px] mx-auto"
      >
        <div className="pr-6 w-full md:w-[65%] mx-auto space-y-4 md:space-y-6 2xl:space-y-12 md:mt-6">
          <Motion.p variants={itemVariants} className="text-[#A0AFBC] text-xs md:text-lg font-mono uppercase">
            #1 most trusted pakistan prediction platform
          </Motion.p>

          <Motion.h1 variants={itemVariants} className="text-3xl md:text-7xl 2xl:text-8xl font-extrabold  drop-shadow-lg leading-12 md:leading-[5.5rem] 2xl:leading-[7.5rem] text-white font-var(--source-font)"          >
            AI-Powered Crypto Trading Insights
          </Motion.h1>
          <Motion.p    variants={itemVariants}
            className="text-sm md:text-2xl md:leading-10 text-white/90"
          >
            Unlock the power of AI-driven market predictions for Binance. Make smarter trading decisions, execute faster trades, and invest with confidence like never before.
          </Motion.p>

          <Motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row gap-2 items-center justify-center md:gap-4 text-xl font-mono text-white"
          >
            <span>Trustpilot</span>
            <div className="inline-flex items-center gap-2 sm:text-2xl">
              <span className="text-yellow-400">★</span>
              <span className="text-yellow-400">★</span>
              <span className="text-yellow-400">★</span>
              <span className="text-yellow-400">★</span>
              <span className="text-yellow-400">★</span>
            </div>
            <span>4.8/5</span>
            <span>based on 1343 reviews</span>
          </Motion.div>

          <Motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <Motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <ButtonGradient text="Learn More" className="min-w-44" />
            </Motion.div>
            <Motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
            <Link to="/login">
              <ButtonGradient text="Get Started" variant="secondary" className="min-w-48" />
              </Link>
            </Motion.div>
          </Motion.div>
        </div>

        <Motion.div
          className="mt-12 md:mt-24 relative z-10 w-[90%] md:w-[100%] mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.8 }}
        >
          <Motion.img src={images.heroGraph} alt="Trading analytics graph" className="w-full" initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }}/>
        </Motion.div>
      </Motion.div>
    </div>
  )
}

export default HeroSection
