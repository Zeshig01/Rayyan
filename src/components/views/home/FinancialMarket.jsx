import { motion as Motion } from "framer-motion";
import images from "../../../constraints/ImageConfig"
import { containerVariants, itemVariants } from "../../../constraints/variants"

const FinancialMarket = () => {
  return (
    <Motion.div id="about"
      className=" w-full max-w-[1440px] mx-auto md:w-[90%]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <Motion.div variants={itemVariants} className="text-center mb-8 w-[70%] mx-auto">
        <h2 className="text-lg md:text-5xl font-semibold drop-shadow-md md:leading-[4.5rem]">
          How “Prediction Web” AI Forecasts Financial Market Trends
        </h2>
      </Motion.div>

      {/* Image + Text Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-[90%] mx-auto">
        <Motion.div
          className="md:pt-10 md:col-span-2"
          variants={itemVariants}
        >
          <Motion.img src={images.marketTrend} alt="Market Trend" className="w-full h-full" initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }} />
        </Motion.div>

        <Motion.div
          className="space-y-4 2xl:space-y-8 md:mt-6 pt-8"
          variants={itemVariants}
        >
          <div className="space-y-2 2xl:space-y-4">
            <h3 className="font-semibold text-xl 2xl:text-2xl font-mono">🔍 Data-Driven Precision</h3>
            <p className="text-lg 2xl:text-xl font-light tracking-wide">
              Our AI processes massive datasets, including economic news, OHLC+Volume, 60+ indicators, and key support/resistance levels, to deliver highly accurate forecasts beyond human intuition.
            </p>
          </div>
          <div className="space-y-2 2xl:space-y-4">
            <h3 className="font-semibold text-xl 2xl:text-2xl font-mono">📊 Real-Time Market Sentiment</h3>
            <p className="text-lg 2xl:text-xl font-light tracking-wide">
              When you add work to your Slate calendar we automatically calculate useful insights.
            </p>
          </div>
          <div className="space-y-2 2xl:space-y-4">
            <h3 className="font-semibold text-xl 2xl:text-2xl font-mono">🤖 Advanced AI Predictions</h3>
            <p className="text-lg 2xl:text-xl font-light tracking-wide">
              Our cutting-edge ensemble model blends machine learning and deep learning for unparalleled accuracy, helping you make smarter and more informed trading decisions.
            </p>
          </div>
        </Motion.div>
      </div>
    </Motion.div>
  )
}

export default FinancialMarket
