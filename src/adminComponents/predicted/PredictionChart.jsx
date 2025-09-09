

// import React, { useEffect, useRef, useState } from "react";
// import Chart from "react-apexcharts";
// import { useGetPredictionDataQuery } from "../../redux/slices/apiSlice";
// import ProfitLosssPredict from "./ProfitLosssPredict";
// import ClipLoader from "react-spinners/ClipLoader";
// import { Skeleton } from "@mui/material";
// // import BuySubcription from "./BuySubcription";
// const PredictionChart = () => {
//   const [chartData, setChartData] = useState({ series: [], options: {} });
//   const [timeFrame, setTimeFrame] = useState("15m");
//   const [isTransitionLoading, setIsTransitionLoading] = useState(false);
//   const [selectedCoin, setSelectedCoin] = useState("BTC");
//   const coins = ["BTC", "SOL", "TRUMP", "SHIB", "DOGE", "PEPE", "TON", "ETH", "XRP"];
//   const [lastActualPrice, setLastActualPrice] = useState(null);
//   const [percentage, setPercentage] = useState(0); // Add percentage state
//   const startTimeRef = useRef(null);
//   const { data: response, isLoading, error } = useGetPredictionDataQuery(
//     { coin: selectedCoin, timeFrame },
//   );
//   const [latestPrice, setLatestPrice] = useState(null);
//   useEffect(() => {
//     if (!isLoading && !isTransitionLoading) return; // Only run when loading or transitioning

//     if (!startTimeRef.current) startTimeRef.current = Date.now(); // Set start time if not already set
//     const maxLoadingTime = 5000; // Assume max loading time of 5 seconds (adjust as needed)
//     const interval = setInterval(() => {
//       const elapsedTime = Date.now() - startTimeRef.current;
//       const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99); // Cap at 99% until data loads
//       setPercentage(newPercentage);
//     }, 100); // Update every 100ms

//     return () => clearInterval(interval);
//   }, [isLoading, isTransitionLoading]);
//   useEffect(() => {
//     setIsTransitionLoading(true); // Start transition loading
//     startTimeRef.current = Date.now(); // Reset start time for new fetch
//     setPercentage(0); // Rese
//     if (!response) return;
//     const historicalData = response.predictions.historical_data || [];
//     const predictedData = response.predictions.predictions || [];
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
//       confidenceLowerSeries.push({ x: currentTime, y: predictedValue - (upperBound - lowerBound) / 2 });
//       confidenceUpperSeries.push({ x: currentTime, y: predictedValue + (upperBound - lowerBound) / 2 });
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
//           {
//             name: "Historical Prices", type: "candlestick", data: candlestickSeries,
//           },
//           ...coloredLineSeries,
//           {
//             name: "Confidence Lower", type: "area", data: confidenceLowerSeries,
//             fill: {
//               type: "gradient",
//               gradient: {
//                 shade: "light",
//                 type: "vertical",
//                 shadeIntensity: 0.1,
//                 gradientToColors: ["#00000000"],
//                 inverseColors: false,
//                 opacityFrom: 0.4,
//                 opacityTo: 0,
//                 stops: [50, 90],
//               },
//             },
//             color: confidencePercentage >= 85 ? "#00ff0033" : "#FF000033",
//             stroke: { width: 0, curve: "smooth" },
//           },
//           {
//             name: "Confidence Upper", type: "area", data: confidenceUpperSeries,
//             fill: {
//               type: "gradient",
//               gradient: {
//                 shade: "light",
//                 type: "vertical",
//                 shadeIntensity: 0.1,
//                 gradientToColors: ["#00000000"],
//                 inverseColors: false,
//                 opacityFrom: 0.4,
//                 opacityTo: 0,
//                 stops: [0, 100],
//               },
//             },
//             color: confidencePercentage >= 85 ? "#00ff0033" : "#FF000033",
//             stroke: { width: 1, curve: "smooth" },
//           },
//         ],
//         options: {
//           legend: {
//             show: false, // This will hide the legend completely
//           },
//           chart: {
//             height: 400, type: "candlestick", stacked: false,
//             zoom: { enabled: true, type: "x", autoScaleYaxis: true },
//             toolbar: {
//               autoSelected: "pan",
//               tools: { zoom: true, zoomin: true, zoomout: true, pan: true, reset: true },
//             },
//           },
//           stroke: { width: [1, 3, 1, 0], curve: "smooth" },
//           fill: { type: ["solid", "solid", "gradient", "gradient"] },
//           colors: [
//             "#fff",
//             "#fff",
//             confidencePercentage >= 85 ? "#008900" : "#FF0000",
//             confidencePercentage >= 85 ? "#008900" : "#FF0000",
//           ],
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
//                 return new Date(val).toLocaleTimeString("en-US", {
//                   hour: "2-digit",
//                   minute: "2-digit",
//                   hour12: false,
//                 });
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
//           },
//           grid: {
//             xaxis: { lines: { show: true } },
//             strokelineArray: 4,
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

//   const predictionData = response?.predictions?.predictions?.[0] || {};

//   return (
//     <div className="w-full p-4 bg-gray-90 text-white rounded-lg shadow-md">
//       <h2 className="text-xl font-bold mb-2 text-center">📈 Live {selectedCoin}/USDT Candlestick Chart</h2>
//       <p className="text-center text-sm mb-4">{selectedCoin}/USDT Prediction Chart ({timeFrame})</p>

//       <div className="">
//         <span className="text-lg font-semibold">Latest Price: </span>
//         <span className={`text-lg font-bold ${latestPrice ? "text-green-400" : "text-red-400"} relative inline-block min-w-[100px]`}>
//           {isLoading ? (
//             <div className="absolute inset-0 flex items-center justify-center">
//               <ClipLoader color="#fff" size={20} />
//             </div>
//           ) : latestPrice != null ? ( // Check if latestPrice is not null/undefined
//             `$${latestPrice.toFixed(2)}`
//           ) : (
//             <ClipLoader color="#fff" size={20} />
//           )}
//         </span>
//       </div>
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <h1>Select Coin</h1>
//           <div className="space-x-5">
//             <select value={selectedCoin} onChange={(e) => {
//               setSelectedCoin(e.target.value);
//               setIsTransitionLoading(true);
//               setIsTransitionLoading(true); // Start transition loading
//               startTimeRef.current = Date.now(); // Reset start time for new fetch
//               setPercentage(0); // Rese
//             }} className="bg-gray-5 t text-sm rounded-lg focus:ring-none focus:border-none block w-full p-2 dark:bg-gray-70 dark:border-gray-6 dark:placeholder-gray-40 dark:text-white dark:focus:ring-none dark:focus:border-blue-50">
//               {coins.map((coin) => (
//                 <option key={coin} value={coin} className="bg-gray-900">
//                   {coin}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//         <div className="flex justify-center space-x-3 mb-4">
//           <button className={`px-3 py-1 rounded ${timeFrame === "15m" ? "bg-[#313135]" : "bg-transparent"}`} onClick={() => {
//             setTimeFrame("15m");
//             setIsTransitionLoading(true); // Trigger loading on timeframe change
//           }}>15m</button>
//           <button className={`px-3 py-1 rounded ${timeFrame === "30m" ? "bg-[#313135]" : "bg-transparent"}`} onClick={() => {
//             setTimeFrame("30m");
//             setIsTransitionLoading(true); // Trigger loading on timeframe change
//           }}>30m</button>
//           <button className={`px-3 py-1 rounded ${timeFrame === "1h" ? "bg-[#313135]" : "bg-transparent"}`} onClick={() => {
//             setTimeFrame("1h");
//             setIsTransitionLoading(true); // Trigger loading on timeframe change
//           }}>1h</button>
//         </div>
//       </div>
//       {isLoading || isTransitionLoading || chartData.series.length === 0 ? ( // Show skeleton if loading or no data
//         <div className="w-full relative">
//           <div className="w-full flex justify-center gap-4">
//             <Skeleton sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }} />
//             <Skeleton sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }} animation="wave" />
//             <Skeleton sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }} />
//             <Skeleton sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }} animation="wave" />
//             <Skeleton sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }} />
//             <Skeleton sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }} animation="wave" />
//           </div>

//           <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
//             <ClipLoader color="#ffffff" size={50} />
//             <span style={{ color: "white", fontSize: "16px" }}>
//               Loading: {Math.round(percentage)}%
//             </span>
//           </div>
//         </div>
//       ) : error ? (
//         <p>Error: {error.data?.message || error.message}</p>
//       ) : (
//         <>      <Chart options={chartData.options} series={chartData.series} type="candlestick" height={400} />
  
//         </>
//       )}
//       <ProfitLosssPredict predictionData={predictionData} actualPrice={lastActualPrice} />
//       {/* <div className="w-[74%] absolute top-56 z-[999] ">
//             <BuySubcription />
//           </div> */}
//     </div>
    
//   );
// };
// export default PredictionChart;



import React, { useEffect, useRef, useState } from "react";
import { useGetPredictionDataQuery } from "../../redux/slices/apiSlice";
import ProfitLosssPredict from "./ProfitLosssPredict";
import ClipLoader from "react-spinners/ClipLoader";
import { Skeleton } from "@mui/material";

const PredictionChart = () => {
  const [timeFrame, setTimeFrame] = useState("1D"); // Default to 1D timeframe
  const [isTransitionLoading, setIsTransitionLoading] = useState(false);
  const [selectedCoin, setSelectedCoin] = useState("BTC");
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
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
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

  return (
    <div className="w-full p-4 bg-gray-900 text-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-2 text-center">
        📊 {selectedCoin}/USDT Price Predictions (1D)
      </h2>
      <p className="text-center text-sm mb-4">Daily price forecasts for {selectedCoin}/USDT</p>

      <div className="mb-4">
        <span className="text-lg font-semibold">Latest Price: </span>
        <span
          className={`text-lg font-bold ${
            latestPrice ? "text-green-400" : "text-red-400"
          } relative inline-block min-w-[100px]`}
        >
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <ClipLoader color="#fff" size={20} />
            </div>
          ) : latestPrice != null ? (
            `$${formatPrice(latestPrice)}`
          ) : (
            <ClipLoader color="#fff" size={20} />
          )}
        </span>
      </div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-sm font-semibold">Select Coin</h1>
          <div className="space-x-2">
            <select
              value={selectedCoin}
              onChange={(e) => {
                setSelectedCoin(e.target.value);
                setIsTransitionLoading(true);
                startTimeRef.current = Date.now();
                setPercentage(0);
              }}
              className="bg-gray-800 text-sm rounded-lg border-none focus:ring-2 focus:ring-blue-500 w-full p-2 text-white"
            >
              {coins.map((coin) => (
                <option key={coin} value={coin} className="bg-gray-900">
                  {coin}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex justify-center space-x-3">
          {["15m", "30m", "1h", "1D"].map((tf) => (
            <button
              key={tf}
              className={`px-3 py-1 rounded text-sm ${
                timeFrame === tf ? "bg-[#313135] text-white" : "bg-transparent text-gray-400"
              } hover:bg-[#313135]`}
              onClick={() => {
                setTimeFrame(tf);
                setIsTransitionLoading(true);
                startTimeRef.current = Date.now();
                setPercentage(0);
              }}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {isLoading || isTransitionLoading ? (
        <div className="w-full relative">
          <div className="w-full flex justify-center gap-4">
            {[...Array(6)].map((_, index) => (
              <Skeleton
                key={index}
                sx={{ bgcolor: "grey.900", height: 350, flexGrow: 1 }}
                animation={index % 2 === 0 ? "wave" : false}
              />
            ))}
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <ClipLoader color="#ffffff" size={50} />
            <span style={{ color: "white", fontSize: "16px" }}>
              Loading: {Math.round(percentage)}%
            </span>
          </div>
        </div>
      ) : error ? (
        <p className="text-red-400 text-center">Error: {error.data?.message || error.message}</p>
      ) : predictionData.length === 0 ? (
        <p className="text-center text-gray-400">
          No prediction data available for {selectedCoin} ({timeFrame}).
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-800 rounded-lg text-sm">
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
      <ProfitLosssPredict
        predictionData={predictionData[0] || {}}
        actualPrice={latestPrice}
      />
    </div>
  );
};

export default PredictionChart;