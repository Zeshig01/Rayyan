import { IoIosLock } from "react-icons/io";
const BuySubcription = () => {
  return (
    <div>
      <div className="p-6  w-full min-h-[25rem] h-full rounded-2xl space-y-2 border border-gray-200 border-opacity-30 bg-white/30 bg-opacity-10 backdrop-blur-xl shadow-lg">
        <div className="space-y-2">
          <h2 className="font-medium">Predicted Course Change</h2>
          <hr />
          <p className="text-sm">The chart below shows the distribution of the predicted course change, and the median of all predictions.</p>
        </div>

        <div className="text-center flex flex-col items-center gap-2 mt-10">
          <span className="text-3xl text-[var(--primary)]"><IoIosLock/></span>
          <p className="font-medium"> Buy Subcription to participate in AI price predictions.</p>
          <button className="py-2 px-6  text-sm font-bold rounded-full bg-[var(--primary)]">
            Buy Subcription
          </button>
        </div>
      </div>
    </div>
  )
}

export default BuySubcription