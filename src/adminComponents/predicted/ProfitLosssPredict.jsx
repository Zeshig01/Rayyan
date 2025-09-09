// import { useGetStatusQuery } from "../../redux/slices/activeSlice";
import BuySubcription from "./BuySubscription";
import { ClipLoader } from "react-spinners";
import { useSelector } from "react-redux";
import images from "../../constraints/ImageConfig";

const ProfitLosssPredict = ({ predictionData, actualPrice, isLoading, selectedCoin }) => {

  const isActiveSubscription = useSelector((state) => state.auth.user?.is_active_subscription);
  const predictionsArray = predictionData?.predictions || [];
  const lastPrediction = predictionsArray[predictionsArray.length - 1] || {};
  const predictedPrice = lastPrediction.predicted_price || 0;
  const tp2 = lastPrediction.tp2 || 0;
  const sl = lastPrediction.sl || 0;
// a
  let decimalPoints = 2;
  switch (selectedCoin) {
    case "BTC":
    case "ETH":
    case "SOL":
    case "Trump":
      decimalPoints = 2;
      break;
    case "PEPE":
    case "SHIB":
      decimalPoints = 8;
      break;
    case "TON":
      decimalPoints = 3;
      break;
    case "XRP":
      decimalPoints = 4;
      break;
    case "Dodge":
      decimalPoints = 5;
      break;
    default:
      decimalPoints = 2;
  }


  const status = predictedPrice > actualPrice ? "Long" : "Sell";
  // const { data: subscriptionStatus, isLoading: statusLoading, } = useGetStatusQuery();

  // useEffect(() => {
  //   if (subscriptionStatus?.active === true) {
  //     console.log("User is subscribed, loading prediction data");
  //   } else {
  //     console.log("User is not subscribed");
  //   }
  // }, []);
  if (isLoading) {
    return (
      <div className="relative py-8 flex justify-center items-center">
        <ClipLoader color="#ffffff" size={40} />
      </div>
    );
  }
  if (!isActiveSubscription) {
    return (
      <div className="relative py-8">
        <div className="w-[90%] mx-auto">
          <BuySubcription height='300px' />
        </div>
      </div>
    );
  }
  // If subscribed, show the full prediction content without BuySubscription
  return (
    <div className="relative py-8">
      <div className="text-white max-w-[80%] 2xl:max-w-[75%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 2xl:gap-32 ">
        <div className="min-h-52 px-8 py-5 bg-[var(--bdSecondary)] rounded-xl  shadow-md shadow-white/25 space-y-4 relative">
          <div className="flex items-center gap-4">
            <h4 className="text-lg 2xl:text-3xl font-bold">Prediction</h4>
            <span className={`block font-bold text-lg 2xl:text-3xl ${predictedPrice > actualPrice ? "text-[#32D777] " : "text-red-500"}`}>
              {status}
            </span>
            <div className="absolute bottom-0 left-0 w-full max-h" >
              {predictedPrice > actualPrice ? <img src={images.long} alt="Long" className="w-full" /> : <img src={images.sell} alt="Sell" className="w-full" />}
            </div>
          </div>
        </div>
        <div className="px-8 py-5 bg-[var(--bdSecondary)] rounded-xl  shadow-md shadow-white/25 space-y-4 2xl:space-y-10 flex flex-col justify-center ">
          <h4 className="text-xl 2xl:text-4xl font-medium">Stop loss</h4>
          <div className="flex items-center justify-between">
            {isLoading ? (
              <div className="p-3"> <ClipLoader color="#ffffff" size={20} /> </div>
            ) : (
              <strong className="text-4xl 2xl:text-7xl text-[#ADB3CC]">
                {sl.toFixed(decimalPoints)}
              </strong>
            )}
            <img src={images.stoploss} alt="" className="size-16 2xl:size-24" />
          </div>
          <h4 className="text-[#00DE73] text-lg 2xl:text-2xl">+1.23%</h4>
        </div>
        <div className="px-8 py-5 bg-[var(--bdSecondary)] rounded-xl shadow-md shadow-white/25 space-y-4 2xl:space-y-10 flex flex-col justify-center">
          <h4 className="text-xl 2xl:text-4xl font-medium">Take Profit</h4>
          <div className="flex items-center justify-between">
            {isLoading ? (
              <div className="p-3"> <ClipLoader color="#ffffff" size={20} /> </div>
            ) : (
              <strong className="text-4xl 2xl:text-7xl text-[#ADB3CC]">
                {tp2.toFixed(decimalPoints)}
              </strong>
            )}
            <img src={images.takeprofit} alt="" className="size-16 2xl:size-24" />
          </div>
          <h4 className="text-[#00DE73] text-lg 2xl:text-2xl">+1.23%</h4>
        </div>
      </div>
    </div>
  );
};

export default ProfitLosssPredict;
