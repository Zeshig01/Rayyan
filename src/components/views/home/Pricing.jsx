import { motion as Motion } from "framer-motion";
import images from "../../../constraints/ImageConfig";
import PricingCard from "./PricingCard";
import { containerVariants, itemVariants } from "../../../constraints/variants"


const Pricing = () => {
  return (
    <Motion.div id="pricing"
      className="pb-24 w-full max-w-[1440px] mx-auto md:w-[90%]"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Motion.div
        className="text-center mb-8 w-[90%] md:w-[70%] mx-auto px-8"
        variants={itemVariants}
      >
        <h2 className="text-xl md:text-5xl font-semibold drop-shadow-lg md:leading-[4.5rem]">
          Choose Your Plan
        </h2>
        <p className="t sm:text-base md:text-2xl mt-6">
          Whether you want to get organized, keep your personal life on track, or boost workplace productivity, Evernote has the right plan for you.
        </p>
      </Motion.div>

      <Motion.div
        className="w-[90%] md:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2  gap-6"
        variants={containerVariants}
      >
        <Motion.div variants={itemVariants}>
          
          <PricingCard
            image={images.free}
            label="Free"
            price="$0/"
            month="3 days"
            title="Capture ideas and find them quickly"
            buttonText="Get Started"
            features={[
              "Limited AI trading signals per day",
              "Basic market trend analysis",
              "Delayed data updates",
              "Community support",
              "Connect primary Google Calendar account",
              "Add due dates, reminders, and notifications to your tasks"
            ]}
          />
        </Motion.div>

        <Motion.div variants={itemVariants}>
          <PricingCard
            image={images.crown}
            label="Pro"
            price="$10.00/"
            month="month"
            title="Capture ideas and find them quickly"
            buttonText="Get Started"
            features={[
              "Unlimited AI-generated buy/sell signals",
              "Real-time market analysis & trend detection",
              "Stop-loss & take-profit recommendations",
              "Instant alerts & notifications",
              "AI-powered risk management tools",
              "Email & chat support",
            ]}
          />
        </Motion.div>
      </Motion.div>
    </Motion.div>
  );
};

export default Pricing;
