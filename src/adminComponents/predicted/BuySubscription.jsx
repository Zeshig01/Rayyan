import { IoIosLock } from "react-icons/io";

const BuySubscription = ({ height }) => {
  return (
    <div className="w-full">
      <div 
        style={{ height: height }}
        className="p-6 w-full min-h-[12rem] rounded-2xl border border-gray-200/30 bg-gradient-to-br from-white/80 to-blue-50/50 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-300"
      >
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 tracking-tight">
          Predicted Course Change          </h2>
          <hr className="border-t border-gray-200/50" />
          <p className="text-sm text-gray-600 leading-relaxed">
          Buy Subscription to unlock AI-powered price predictions and see the future of course changes.          </p>
        </div>

        <div className="mt-8 text-center flex flex-col items-center gap-4">
          <span className="text-4xl text-blue-600 animate-pulse">
            <IoIosLock />
          </span>
          <p className="font-semibold text-gray-700 text-lg">
          Buy Subscription to access premium AI predictions          </p>
          <button className="py-2.5 px-8 text-sm font-bold rounded-full bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg">
          Buy Subscription          </button>
        </div>
      </div>
    </div>
  );
};

export default BuySubscription;