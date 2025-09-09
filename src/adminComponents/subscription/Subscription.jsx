import FreeIcon from "../../assets/plan-icons/free.svg";
import ProIcon from "../../assets/plan-icons/pro.svg";
import PremiumIcon from "../../assets/plan-icons/diamand.svg";

const Subscription = () => {
  const plans = [
    {
      icon: FreeIcon,
      plan:"Free",
      title: "Capture ideas and find them quickly",
      price: "$0/",
      month:"3 day",
      features: [
        "Limited AI trading signals per day",
        "Basic Job Matching & Insights",
        "Standard Data Refresh",
        "Community-Only Support",
        "Connect One Calendar Account",
        "Add Reminders & Due Dates",
      ],
      buttonText: "Subcribe",
    },
    {
      icon: ProIcon,
      plan:"Pro",
      title: "Capture ideas and find them quickly",
      price: "$10.00/",
      month:"month",
      features: [
        "Limited Job Alerts Per Day",
        "Basic Job Matching & Insights",
        "Standard Data Refresh",
        "Community-Only Support",
        "Connect One Calendar Account",
        "Add Reminders & Due Dates",
      ],
      buttonText: "Subscribe",
    },
  ];

  return (
    <div className="text-white p-8">
      <div className="bg-[var(--bdSecondary)] p-6 py-10 2xl:py-20 rounded-lg text-center">
        <div className="md:w-[80%] mx-auto text-center">
          <h1 className="text-lg md:text-3xl 2xl:text-5xl font-bold mb-3">Select Plan</h1>
          <p className="text-sm md:text-[11.7px] 2xl:text-2xl md:leading-8 mb-10 text-gray-300 2xl:mt-12">
            At Today Trads, we offer flexible pricing plans designed to fit every
            trader's needs, whether you're just starting out or managing high-volume
            trades. Choose the perfect plan to unlock AI-powered trading insights,
            real-time analysis, and risk management tools.
          </p>
          <div className=" grid grid-cols-1 lg:grid-cols-2 justify-center gap-8 lg:gap-20 2xl:mt-20">
            {plans.map((plan, index) => (
              <div key={index}
                className="p-6 border rounded-lg w-full flex flex-col justify-between text-start items-start" 
              >
                <span className="text-lg md:text-2xl 2xl:text-4xl mb-4 ">{plan.plan}</span>
                <div className="flex items-end gap-1">
                  <p className="text-white text-3xl 2xl:text-5xl mb-6 font-semibold ">{plan.price}</p>
                  <p className="text-white 2xl:text-2xl  mb-6 font-semibold ">{plan.month}</p>
                </div>
                <h2 className="md:text-xl 2xl:text-2xl font-medium mb-4 2xl:mb-8">{plan.title}</h2>
                <ul className="mb-6 text-gray-300 space-y-4 2xl:space-y-8">  
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="text-sm md:text-lg 2xl:text-2xl"> ✓ {feature}</li>
                  ))}
                </ul>
                <div className="mt-8 mb-8 w-full"> 
                  <button className={`w-full px-6 py-3 2xl:py-4 border rounded-lg shadow-lg shadow-white/20 transition duration-300`} >
                    {plan.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>      
    </div>
  );
};

export default Subscription;