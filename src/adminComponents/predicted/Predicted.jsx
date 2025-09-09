// import React, { useEffect, useRef, useState } from "react";
// import Chart from "react-apexcharts";
// import { useGetPredictionDataQuery } from "../../redux/slices/apiSlice";
// import { useSelector } from "react-redux";
// import ProfitLosssPredict from "./ProfitLosssPredict";
// import ClipLoader from "react-spinners/ClipLoader";
// import { Skeleton } from "@mui/material";
// import BuySubcription from "./BuySubscription";
// import ButtonGradient from "../../components/globalComponents/ButtonGradient";

// import BTC from '../../assets/coins/btc.svg';
// import SOL from '../../assets/coinpng/SOL.png';
// import TRUMP from '../../assets/coinpng/TRUMP.png';
// import SHIB from '../../assets/coinpng/SHIB.png';
// import DOGE from '../../assets/coinpng/DOGE.png';
// import PEPE from '../../assets/coinpng/PEPE.png';
// import TON from '../../assets/coinpng/TON.png';
// import ETH from '../../assets/coinpng/ETH.png';
// import XRP from '../../assets/coinpng/XRP.png';
// import TimeframeButton from "../globalComponents/TimeframeButton";

// const coinImages = { BTC, SOL, TRUMP, SHIB, DOGE, PEPE, TON, ETH, XRP,};

// const Predicted = () => {

//   const [chartData, setChartData] = useState({ series: [], options: {} });
//   const isActiveSubscription = useSelector((state) => state.auth.user?.is_active_subscription);
//   const [timeFrame, setTimeFrame] = useState("15m");
//   const [isTransitionLoading, setIsTransitionLoading] = useState(false);
//   const selectedCoinFromRedux = useSelector((state) => state.crypto.selectedSymbol);
//   const [selectedCoin, setSelectedCoin] = useState(selectedCoinFromRedux);
//   const coins = ["BTC", "SOL", "TRUMP", "SHIB", "DOGE", "PEPE", "TON", "ETH", "XRP"];
//   const [lastActualPrice, setLastActualPrice] = useState(null);
//   const [percentage, setPercentage] = useState(0);
//   const startTimeRef = useRef(null);
//   const { data: response, isLoading, error } = useGetPredictionDataQuery({ coin: selectedCoin, timeFrame });
//   const [latestPrice, setLatestPrice] = useState(null);

//   useEffect(() => {
//     const params = new URLSearchParams(window.location.search);
//     const urlCoin = params.get("coin");
//     if (urlCoin && coins.includes(urlCoin)) {
//       setSelectedCoin(urlCoin);
//     } else {
//       setSelectedCoin(selectedCoinFromRedux);
//     }
//   }, [selectedCoinFromRedux]);

//   useEffect(() => {
//     if (!isLoading && !isTransitionLoading) return;

//     if (!startTimeRef.current) startTimeRef.current = Date.now();
//     const maxLoadingTime = 5000;
//     const interval = setInterval(() => {
//       const elapsedTime = Date.now() - startTimeRef.current;
//       const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99);
//       setPercentage(newPercentage);
//     }, 100);

//     return () => clearInterval(interval);
//   }, [isLoading, isTransitionLoading]);

//   useEffect(() => {
//     setIsTransitionLoading(true);
//     startTimeRef.current = Date.now();
//     setPercentage(0);
//     if (!response) return;
//     console.log("API Response:", response);
//     console.log("last_actual_price:", response.predictions.last_actual_price);
//     const historicalData = response.predictions.historical_data || [];
//     const predictedData = response.predictions.predictions || [];
//     // const predictedNewData = response.predictions || [];

//     const lastActualPrice = response.predictions.last_actual_price || null;
//     const confidencePercentage = parseFloat(predictedData[0]?.confidence_percentage) || 0;
//     const confidenceInterval = predictedData[0]?.confidence_interval || "0 to 0";
//     const intervalString = typeof confidenceInterval === "string" ? confidenceInterval : "0 to 0";
//     const [lowerBound, upperBound] = intervalString.split(" to ").map(Number);
//     setLastActualPrice(lastActualPrice);
//     setLatestPrice(lastActualPrice);
//     const candlestickSeries = historicalData.map((item) => ({
//       x: new Date(item.timestamp_utc).getTime(),
//       y: [item.open, item.high, item.low, item.close],
//     }));
//     const lastHistoricalTime =
//       candlestickSeries.length > 0 ? candlestickSeries[candlestickSeries.length - 1].x : null;
//     let numPoints, intervalMinutes;
//     switch (timeFrame) {
//       case "15m":
//         numPoints = 15;
//         intervalMinutes = 1;
//         break;
//       case "30m":
//         numPoints = 6;
//         intervalMinutes = 5;
//         break;
//       case "1h":
//         numPoints = 4;
//         intervalMinutes = 15;
//         break;
//       default:
//         numPoints = 15;
//         intervalMinutes = 1;
//     }
//     const lineSeries = [];
//     const confidenceLowerSeries = [];
//     const confidenceUpperSeries = [];
//     const baseTime = lastHistoricalTime || new Date().getTime();
//     let previousPrice =
//       lastActualPrice ||
//       (candlestickSeries.length > 0 ? candlestickSeries[candlestickSeries.length - 1].y[3] : null);
//     const coloredLineSeries = [];

//     for (let i = 0; i < numPoints; i++) {
//       const predictedValue = predictedData[i]
//         ? predictedData[i].predicted_price
//         : predictedData[predictedData.length - 1]?.predicted_price || lastActualPrice;
//       const currentTime = baseTime + (i + 1) * intervalMinutes * 60 * 1000;

//       if (previousPrice !== null) {
//         const color = predictedValue >= previousPrice ? "#008900" : "#FF0000";
//         coloredLineSeries.push({
//           name: ``,
//           type: "line",
//           data: [
//             { x: i === 0 ? baseTime : baseTime + i * intervalMinutes * 60 * 1000, y: previousPrice },
//             { x: currentTime, y: predictedValue },
//           ],
//           color: color,
//         });
//       }
//       lineSeries.push({ x: currentTime, y: predictedValue });
//       confidenceLowerSeries.push({ x: currentTime, y: predictedValue - (upperBound - lowerBound) / 10 });
//       confidenceUpperSeries.push({ x: currentTime, y: predictedValue + (upperBound - lowerBound) / 0.15 });
//       previousPrice = predictedValue;
//     }
//     let visibleRangeMinutes, tickIntervalMinutes;
//     switch (timeFrame) {
//       case "15m":
//         visibleRangeMinutes = 60;
//         tickIntervalMinutes = 15;
//         break;
//       case "30m":
//         visibleRangeMinutes = 120;
//         tickIntervalMinutes = 30;
//         break;
//       case "1h":
//         visibleRangeMinutes = 240;
//         tickIntervalMinutes = 60;
//         break;
//       default:
//         visibleRangeMinutes = 60;
//         tickIntervalMinutes = 15;
//     }
//     const tickAmount = Math.floor(visibleRangeMinutes / tickIntervalMinutes);
//     setTimeout(() => {
//       setChartData({
//         series: [
//           { name: "Historical Prices", type: "candlestick", data: candlestickSeries },
//           ...coloredLineSeries,
//           {
//             name: "Predicted Prices",
//             type: "line",
//             data: lineSeries,
//             color: confidencePercentage >= 85 ? "#008900" : "#FF0000",
//             stroke: { width: 3, curve: "smooth" },
//           },
//         ],
//         options: {
//           tooltip: {
//             enabled: true,
//             theme: "dark",
//             x: { show: true, format: 'dd MMM HH:mm' },
//             y: {
//               formatter: function (val) { return val.toFixed(2); },
//               title: {formatter: (seriesName) => seriesName,},
//             },
//           },
//           legend: { show: false },
//           chart: {
//             height: 400,
//             type: "candlestick",
//             stacked: false,
//             zoom: { enabled: true, type: "x", autoScaleYaxis: true },
//             toolbar: {
//               autoSelected: "pan",
//               tools: { zoom: true, zoomin: true, zoomout: true, pan: true, reset: true },
//             },
//           },
//           stroke: { width: [1, 3, 3], curve: "smooth" },
//           fill: { type: ["solid", "solid", "solid"] },
//           colors: [ "#fff", "#fff", confidencePercentage >= 85 ? "#008900" : "#FF0000", ],
//           xaxis: {
//             type: "datetime",
//             title: { text: "Time (UTC)", style: { color: "#FFFFFF" } },
//             min: lastHistoricalTime ? lastHistoricalTime - (0.75 * visibleRangeMinutes * 60 * 1000) : undefined,
//             max: lastHistoricalTime ? lastHistoricalTime + (0.25 * visibleRangeMinutes * 60 * 1000) : undefined,
//             tickAmount: tickAmount,
//             strokeDashArray: 4,
//             labels: {
//               style: { colors: "#FFFFFF" },
//               datetimeUTC: true,
//               formatter: function (val) {
//                 return new Date(val).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false, });
//               },
//             },
//           },
//           annotations: {
//             xaxis: [
//               {
//                 x: lastHistoricalTime,
//                 borderColor: "#FF0000",
//                 strokeDashArray: 4,
//                 label: { style: { color: "#fff", background: "#FF0000" } },
//               },
//             ],
//           }, grid: {
//             xaxis: { lines: { show: false } }, // Show vertical grid lines
//             yaxis: { lines: { show: true } }, // Hide horizontal grid lines
//             strokeLineArray: 4,
//             borderColor: "gray",
//           },
//           yaxis: {
//             title: { text: "Price (USDT)", style: { color: "#FFFFFF" } },
//             labels: { style: { colors: "#FFFFFF" } },
//             decimalsInFloat: 2,
//             opposite: true,
//           },
//           scrollbar: { enabled: true, height: 10 },
//         },
//       });
//       setIsTransitionLoading(false);
//     }, 6000);
//   }, [response, timeFrame, selectedCoin]);

//   if (isLoading) {
//     return (
//       <div className="w-full p-4 flex justify-center items-center">
//         <ClipLoader color="#ffffff" size={50} />
//       </div>
//     );
//   }

//   if (!isActiveSubscription) {
//     return (
//       <div className="w-full p-4 bg-gray-90 text-white rounded-lg shadow-md">
//         <div className="w-[90%] mx-auto">
//           <BuySubcription height="568px" />
//         </div>
//       </div>
//     );
//   }
  
//   return (
//     <div className="w-full p-4 bg-gray-90 text-white rounded-lg shadow-md">
//       <div className="flex flex-col md:flex-row items-center justify-between w-[97%] mx-auto">
//         <div className="flex flex-col gap-6">
//           <h2 className="text-xl 2xl:text-3xl text-[#ADB3CC] font-medium mb-2 ">Prediction Web Prediction:</h2>
//           <p className="text-sm 2xl:text-2xl text-[#929398] font-light mb-4">Accurate market forecasts powered by real-time data and AI-driven insights.</p>
//         </div>
//         <ButtonGradient text="Trade" className="min-w-36" />
//       </div>
//       <ProfitLosssPredict predictionData={response?.predictions || {}} selectedCoin={selectedCoin} actualPrice={lastActualPrice} isLoading={isLoading} />
//       <div className="w-[97%] mx-auto mt-12">
//         <div className="flex flex-col md:flex-row md:items-center justify-between w-[99%] mx-auto">
//           <div className="flex items-center gap-3">
//             <div className="space-x-2 items-center flex">
//               {selectedCoin && (
//                 <img src={coinImages[selectedCoin]} alt={`${selectedCoin} icon`} className="w-8 h-8 object-contain" />
//               )}
//               <select
//                 value={selectedCoin}
//                 onChange={(e) => { setSelectedCoin(e.target.value); setIsTransitionLoading(true); startTimeRef.current = Date.now(); setPercentage(0); }}
//                 className="bg-gray-5  text-sm md:text-lg 2xl:text-2xl rounded-lg focus:ring-none focus:border-none block w-full p-2 dark:bg-gray-70 dark:border-gray-6 dark:placeholder-gray-40 dark:text-white dark:focus:ring-none dark:focus:border-blue-50"
//               >
//                 {coins.map((coin) => (
//                   <option key={coin} value={coin} className="bg-gray-900 text-lg 2xl:text-xl">{coin}</option>
//                 ))}
//               </select>
//             </div>
//           </div>
//           <div className="flex md:justify-center space-x-3 mb-4">
//             <TimeframeButton label="15m" value="15m" activeTimeframe={timeFrame} onClick={(value) => { setTimeFrame(value); setIsTransitionLoading(true); }}/>
//             <TimeframeButton label="30m" value="30m" activeTimeframe={timeFrame} onClick={(value) => { setTimeFrame(value); setIsTransitionLoading(true); }}/>
//             <TimeframeButton label="1h" value="1h" activeTimeframe={timeFrame} onClick={(value) => { setTimeFrame(value); setIsTransitionLoading(true); }}/>
//           </div>
//         </div>
//         <span className={`text-lg 2xl:text-2xl font-bold ${latestPrice ? "white" : "text-red-400"} relative inline-block min-w-[100px]`}>
//           {isLoading ? (
//             <div className="absolute inset-0 flex items-center justify-center">
//               <ClipLoader color="#fff" size={20} />
//             </div>
//           ) : latestPrice != null ? (
//             <h1 className="text-2xl ml-4 mt-4 mb-10">$ {Number(latestPrice).toFixed(2)}</h1>
//           ) : (
//             <ClipLoader color="#fff" size={20} />
//           )}
//         </span>
//       </div>

//       {isLoading || isTransitionLoading || chartData.series.length === 0 ? (
//         <div className="w-full relative" style={{ minHeight: '350px' }}>
//           <div className="w-full flex flex-wrap justify-center gap-4 px-2">
//             {[...Array(5)].map((_, index) => (
//               <Skeleton
//                 key={index}
//                 sx={{ bgcolor: 'grey.900', height: 350, flexGrow: 1, minWidth: 120, width: '100%', maxWidth: '180px',}}
//                 animation={index % 2 === 0 ? 'wave' : false}
//               />
//             ))}
//           </div>
//           <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-2">
//             <ClipLoader color="#ffffff" size={50} />
//             <span className="text-white text-base">Loading: {Math.round(percentage)}%</span>
//           </div>
//         </div>
//       ) : error ? (
//         <p>Error: {error.data?.message || error.message}</p>
//       ) : (
//         <>
//           <Chart options={chartData.options} series={chartData.series} type="candlestick" height={500} />
//           <div className="w-[81%] absolute top-[7rem] z-[999]"></div>
//         </>
//       )}
//     </div>
//   );
// };

// export default Predicted;

import React, { useEffect, useRef, useState } from "react";
import { useGetPredictionDataQuery } from "../../redux/slices/apiSlice";
import { useSelector } from "react-redux";
import ClipLoader from "react-spinners/ClipLoader";
import BuySubcription from "./BuySubscription";
import ButtonGradient from "../../components/globalComponents/ButtonGradient";
import BTC from '../../assets/coins/btc.svg';
import SOL from '../../assets/coinpng/SOL.png';
import TRUMP from '../../assets/coinpng/TRUMP.png';
import SHIB from '../../assets/coinpng/SHIB.png';
import DOGE from '../../assets/coinpng/DOGE.png';
import PEPE from '../../assets/coinpng/PEPE.png';
import TON from '../../assets/coinpng/TON.png';
import ETH from '../../assets/coinpng/ETH.png';
import XRP from '../../assets/coinpng/XRP.png';
import TimeframeButton from "../globalComponents/TimeframeButton";

const coinImages = { BTC, SOL, TRUMP, SHIB, DOGE, PEPE, TON, ETH, XRP };

const Predicted = () => {
  const [isTransitionLoading, setIsTransitionLoading] = useState(false);
  const isActiveSubscription = useSelector((state) => state.auth.user?.is_active_subscription);
  const [timeFrame, setTimeFrame] = useState("1D");
  const selectedCoinFromRedux = useSelector((state) => state.crypto.selectedSymbol);
  const [selectedCoin, setSelectedCoin] = useState(selectedCoinFromRedux);
  const coins = ["BTC", "SOL", "TRUMP", "SHIB", "DOGE", "PEPE", "TON", "ETH", "XRP"];
  const [latestPrice, setLatestPrice] = useState(null);
  const [predictionData, setPredictionData] = useState([]);
  const [percentage, setPercentage] = useState(0);
  const startTimeRef = useRef(null);
  const { data: response, isLoading, error } = useGetPredictionDataQuery({
    coin: selectedCoin,
    timeFrame,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlCoin = params.get("coin");
    if (urlCoin && coins.includes(urlCoin)) {
      setSelectedCoin(urlCoin);
    } else {
      setSelectedCoin(selectedCoinFromRedux);
    }
  }, [selectedCoinFromRedux]);

  useEffect(() => {
    if (!isLoading && !isTransitionLoading) return;

    if (!startTimeRef.current) startTimeRef.current = Date.now();
    const maxLoadingTime = 5000;
    const interval = setInterval(() => {
      const elapsedTime = Date.now() - startTimeRef.current;
      const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99);
      setPercentage(newPercentage);
    }, 100);

    return () => clearInterval(interval);
  }, [isLoading, isTransitionLoading]);

  useEffect(() => {
    setIsTransitionLoading(true);
    startTimeRef.current = Date.now();
    setPercentage(0);
    if (!response) return;

    const predictions = response.predictions?.predictions || response.predictions || [];
    setPredictionData(predictions);
    setLatestPrice(response.predictions?.last_actual_price || response.last_actual_price || null);
    setIsTransitionLoading(false);
  }, [response, timeFrame, selectedCoin]);

  const formatDateTime = (dateTime) => {
    const date = new Date(dateTime);
    if (timeFrame === "1D") {
      return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
    }
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  const formatPrice = (price) => {
    return price ? Number(price).toFixed(2) : "N/A";
  };

  const getTrendIndicator = (predictedPrice, previousPrice) => {
    if (!predictedPrice || !previousPrice) return null;
    return predictedPrice >= previousPrice ? (
      <span className="text-green-500">↑</span>
    ) : (
      <span className="text-red-500">↓</span>
    );
  };

  if (isLoading || isTransitionLoading) {
    return (
      <div className="w-full p-4 flex justify-center items-center">
        <ClipLoader color="#ffffff" size={50} />
        <span className="text-white text-base ml-4">Loading: {Math.round(percentage)}%</span>
      </div>
    );
  }

  if (!isActiveSubscription) {
    return (
      <div className="w-full p-4 bg-gray-900 text-white rounded-lg shadow-md">
        <div className="w-[90%] mx-auto">
          <BuySubcription height="568px" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full p-4 bg-gray-900 text-white rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row items-center justify-between w-[97%] mx-auto mb-6">
        <div className="flex flex-col gap-4">
          <h2 className="text-xl 2xl:text-3xl text-gray-300 font-medium">
            Price Predictions for {selectedCoin}
          </h2>
          <p className="text-sm 2xl:text-lg text-gray-400 font-light">
            Real-time AI-driven price forecasts for informed trading.
          </p>
        </div>
        <ButtonGradient text="Trade Now" className="min-w-36" />
      </div>

      <div className="w-[97%] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between w-full mb-4">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="flex items-center space-x-2">
              {selectedCoin && (
                <img
                  src={coinImages[selectedCoin]}
                  alt={`${selectedCoin} icon`}
                  className="w-8 h-8 object-contain"
                />
              )}
              <select
                value={selectedCoin}
                onChange={(e) => {
                  setSelectedCoin(e.target.value);
                  setIsTransitionLoading(true);
                  startTimeRef.current = Date.now();
                  setPercentage(0);
                }}
                className="bg-gray-800 text-sm md:text-lg rounded-lg border-none focus:ring-2 focus:ring-blue-500 w-full p-2 text-white"
              >
                {coins.map((coin) => (
                  <option key={coin} value={coin} className="bg-gray-900 text-lg">
                    {coin}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex space-x-2">
            {["15m", "30m", "1h", "1D"].map((tf) => (
              <TimeframeButton
                key={tf}
                label={tf}
                value={tf}
                activeTimeframe={timeFrame}
                onClick={(value) => {
                  setTimeFrame(value);
                  setIsTransitionLoading(true);
                  startTimeRef.current = Date.now();
                  setPercentage(0);
                }}
              />
            ))}
          </div>
        </div>
        <div className="mb-6">
          <span className="text-lg 2xl:text-2xl font-bold text-white">
            Latest Price:{" "}
            {latestPrice ? (
              `$${formatPrice(latestPrice)}`
            ) : (
              <ClipLoader color="#fff" size={20} />
            )}
          </span>
        </div>
      </div>

      {error ? (
        <p className="text-red-400 text-center">Error: {error.data?.message || error.message}</p>
      ) : predictionData.length === 0 ? (
        <p className="text-center text-gray-400">
          No prediction data available for {selectedCoin} ({timeFrame}).
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-800 rounded-lg text-sm 2xl:text-base">
            <thead>
              <tr className="text-left text-gray-300">
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Trend</th>
                <th className="px-4 py-3">Predicted Price ($)</th>
                <th className="px-4 py-3">Take Profit 1 ($)</th>
                <th className="px-4 py-3">Take Profit 2 ($)</th>
                <th className="px-4 py-3">Stop Loss ($)</th>
                <th className="px-4 py-3">Confidence Interval ($)</th>
              </tr>
            </thead>
            <tbody>
              {predictionData.map((prediction, index) => (
                <tr key={index} className="border-t border-gray-700">
                  <td className="px-4 py-3">{formatDateTime(prediction.time)}</td>
                  <td className="px-4 py-3">
                    {getTrendIndicator(
                      prediction.predicted_price,
                      index === 0 ? latestPrice : predictionData[index - 1]?.predicted_price
                    )}
                  </td>
                  <td className="px-4 py-3">{formatPrice(prediction.predicted_price)}</td>
                  <td className="px-4 py-3">{formatPrice(prediction.tp1)}</td>
                  <td className="px-4 py-3">{formatPrice(prediction.tp2)}</td>
                  <td className="px-4 py-3">{formatPrice(prediction.sl)}</td>
                  <td className="px-4 py-3">
                    {prediction.confidence_interval
                      ? `${formatPrice(prediction.confidence_interval[0])} - ${formatPrice(
                          prediction.confidence_interval[1]
                        )}`
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Predicted;