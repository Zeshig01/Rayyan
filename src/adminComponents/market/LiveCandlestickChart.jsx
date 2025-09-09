// import React, { useEffect, useState, useRef } from "react";
// import Chart from "react-apexcharts";
// import { getChartOptions } from "./ChartOptions";
// import { useSelector, useDispatch } from "react-redux";
// import { setSelectedSymbol } from "../../redux/slices/cryptoSlice";
// import { LuChartNoAxesCombined } from "react-icons/lu";
// import BTC from '../../assets/svgIcons/btc.svg';
// import SOL from '../../assets/coinpng/SOL.png';
// import TRUMP from '../../assets/coinpng/TRUMP.png';
// import SHIB from '../../assets/coinpng/SHIB.png';
// import DOGE from '../../assets/coinpng/DOGE.png';
// import PEPE from '../../assets/coinpng/PEPE.png';
// import TON from '../../assets/coinpng/TON.png';
// import XRP from '../../assets/coinpng/XRP.png';
// import ETH from '../../assets/coinpng/ETH.png';
// import ClipLoader from "react-spinners/ClipLoader";
// import ChartLoadingSkeleton from "../globalComponents/ChartLoadingSkeleton";
// import SymbolSelector from "./SymbolSelector";
// import { endpoints } from "../../constraints/apiConfig";
// import ButtonGradient from "../../components/globalComponents/ButtonGradient";
// import TimeframeButton from "../globalComponents/TimeframeButton";

// const LiveCandlestickChart = ({ symbolFromUrl }) => {
//   const [candlestickData, setCandlestickData] = useState([]);
//   const [timeframe, setTimeframe] = useState("1m");
//   const [newLatestPrice, setnewLatestPrice] = useState(null);
//   const [priceLoading, setPriceLoading] = useState(true);
//   const [chartLoading, setChartLoading] = useState(true);
//   const selectedSymbol = useSelector((state) => state.crypto.selectedSymbol);
//   const dispatch = useDispatch();
//   const [percentage, setPercentage] = useState(0);
//   const startTimeRef = useRef(null);

//   useEffect(() => {
//     if (!chartLoading || !startTimeRef.current) return;
//     const maxLoadingTime = 10000;
//     const interval = setInterval(() => {
//       const elapsedTime = Date.now() - startTimeRef.current;
//       const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99);
//       setPercentage(newPercentage);
//     }, 100);

//     return () => clearInterval(interval);
//   }, [chartLoading]);

//   const wsPrice = useRef(null);
//   const wsCandle = useRef(null);
//   const reconnectTimerPrice = useRef(null);
//   const reconnectTimerCandle = useRef(null);
//   const chartRef = useRef(null);

//   const priceWebSocketUrl = `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=1m`;

//   const symbolImages = {
//     BTC: BTC,
//     ETH: ETH,
//     SOL: SOL,
//     TRUMP: TRUMP,
//     SHIB: SHIB,
//     DOGE: DOGE,
//     PEPE: PEPE,
//     TON: TON,
//     XRP: XRP,
//   };

//   const getCandleWebSocketUrl = (selectedTimeframe) => {
//     switch (selectedTimeframe) {
//       case "1m":
//         return `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=1m`;
//       case "15m":
//         return `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=15m`;
//       case "30m":
//         return `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=30m`;
//       case "1h":
//         return `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=1h`;
//       case "1d":
//         return `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=1d`;
//       default:
//         return `${endpoints.WebSocketURL}/?symbol=${selectedSymbol}USDT&timeframes=1m`;
//     }
//   };

//   const connectPriceWebSocket = () => {
//     wsPrice.current = new WebSocket(priceWebSocketUrl);
//     wsPrice.current.onopen = () => console.log("Price WebSocket Connected (1m)");
//     setPriceLoading(true);
//     wsPrice.current.onmessage = (event) => {
//       const jsonData = JSON.parse(event.data);
//       if (jsonData.timestamp && jsonData.close) {
//         setnewLatestPrice(parseFloat(jsonData.close));
//         setPriceLoading(false);
//         console.log("💰 Latest Price Updated (1m):", jsonData.close);
//       }
//     };
//     wsPrice.current.onerror = (error) => {
//       console.error("Price WebSocket Error:", error);
//       wsPrice.current.close();
//     };
//     wsPrice.current.onclose = (event) => {
//       console.warn("⚠ Price WebSocket Disconnected. Reconnecting in 5 seconds...");
//       if (event.code !== 1000) {
//         clearTimeout(reconnectTimerPrice.current);
//         reconnectTimerPrice.current = setTimeout(connectPriceWebSocket, 5000);
//       }
//     };
//   };

//   const connectCandleWebSocket = () => {
//     if (wsCandle.current) {
//       wsCandle.current.close();
//     }
//     wsCandle.current = new WebSocket(getCandleWebSocketUrl(timeframe));
//     wsCandle.current.onopen = () => console.log(`Candle WebSocket Connected for ${timeframe}`);
//     startTimeRef.current = Date.now();
//     setChartLoading(true);
//     setPercentage(0);
//     wsCandle.current.onmessage = (event) => {
//       const jsonData = JSON.parse(event.data);
//       if (jsonData.historical_data && jsonData.historical_data[timeframe]) {
//         const newCandles = jsonData.historical_data[timeframe]
//           .map((candle) => {
//             if (!candle.timestamp || !candle.open || !candle.high || !candle.low || !candle.close) {
//               console.log("Invalid historical candlestick data format for candle:", candle);
//               return null;
//             }
//             return [
//               candle.timestamp,
//               parseFloat(candle.open),
//               parseFloat(candle.high),
//               parseFloat(candle.low),
//               parseFloat(candle.close),
//             ];
//           })
//           .filter((candle) => candle !== null);
//         if (newCandles.length === 0) {
//           console.log("No valid historical candles to process");
//           return;
//         }
//         setCandlestickData((prevData) => {
//           const combinedData = [...prevData, ...newCandles];
//           const uniqueData = Array.from(new Map(combinedData.map((c) => [c[0], c])).values());
//           const updatedData = uniqueData.slice(-100);
//           if (chartRef.current) {
//             chartRef.current.chart.updateSeries([{ data: updatedData }]);
//           }
//           console.log(`📈 Updated Historical Candlestick Data (${timeframe}):`, updatedData);
//           setChartLoading(false);
//           setPercentage(100);
//           return updatedData;
//         });
//       } else if (jsonData.timestamp && jsonData.open && jsonData.high && jsonData.low && jsonData.close) {
//         const newCandle = [
//           jsonData.timestamp,
//           parseFloat(jsonData.open),
//           parseFloat(jsonData.high),
//           parseFloat(jsonData.low),
//           parseFloat(jsonData.close),
//         ];
//         setCandlestickData((prevData) => {
//           const filteredData = prevData.filter((c) => c[0] !== newCandle[0]);
//           const updatedData = [...filteredData, newCandle].slice(-100);
//           if (chartRef.current) {
//             chartRef.current.chart.updateSeries([{ data: updatedData }]);
//           }
//           console.log(`📈 Updated Real-Time Candlestick Data (${timeframe}):`, updatedData);
//           return updatedData;
//         });
//       }
//     };
//     wsCandle.current.onerror = (error) => {
//       console.error("Candle WebSocket Error:", error);
//       wsCandle.current.close();
//     };
//     wsCandle.current.onclose = (event) => {
//       console.warn(`⚠ Candle WebSocket Disconnected (${timeframe}). Reconnecting in 5 seconds...`);
//       if (event.code !== 1000) {
//         clearTimeout(reconnectTimerCandle.current);
//         reconnectTimerCandle.current = setTimeout(connectCandleWebSocket, 5000);
//       }
//     };
//   };

//   const handleSymbolChange = (event) => {
//     const newSymbol = event.target.value;
//     const newUrl = `${window.location.origin}${window.location.pathname}?symbol=${newSymbol}&timeframe=${timeframe}`;
//     window.open(newUrl, "_blank");
//   };

//   const handlePredictionClick = () => {
//     // Open the Predicted component in a new tab with the selected symbol
//     const predictionUrl = `${window.location.origin}/admin/predicted?coin=${selectedSymbol}`;
//     window.open(predictionUrl, "_blank");
//   };

//   useEffect(() => {
//     const params = new URLSearchParams(window.location.search);
//     const urlSymbol = symbolFromUrl || params.get("symbol") || "BTC";
//     const urlTimeframe = params.get("timeframe") || "1m";
//     if (urlSymbol !== selectedSymbol) {
//       dispatch(setSelectedSymbol(urlSymbol));
//     }
//     if (urlTimeframe !== timeframe) {
//       setTimeframe(urlTimeframe);
//     }
//   }, [dispatch, selectedSymbol, symbolFromUrl]);

//   useEffect(() => {
//     connectPriceWebSocket();
//     return () => {
//       wsPrice.current?.close();
//       clearTimeout(reconnectTimerPrice.current);
//     };
//   }, [selectedSymbol]);

//   useEffect(() => {
//     connectCandleWebSocket();
//     return () => {
//       wsCandle.current?.close();
//       clearTimeout(reconnectTimerCandle.current);
//     };
//   }, [timeframe, selectedSymbol]);

//   const options = getChartOptions();
//   const handleTimeframeChange = (newTimeframe) => {
//     setTimeframe(newTimeframe);
//     setCandlestickData([]);
//     setChartLoading(true);
//   };

//   useEffect(() => {
//     if (selectedSymbol && candlestickData.length > 0) {
//       const recent = JSON.parse(localStorage.getItem("recent_charts")) || [];
      
//       // First, filter out any entries older than 24 hours (or your desired time)
//       const now = Date.now();
//       const oneDay = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
//       const filteredRecent = recent.filter(chart => 
//         (now - chart.timestamp) <= oneDay
//       );
  
//       const newEntry = {
//         symbol: selectedSymbol,
//         series: candlestickData.slice(-30),
//         icon: symbolImages[selectedSymbol],
//         timestamp: now,
//         change: ((candlestickData.at(-1)?.[4] - candlestickData[0]?.[1]) / candlestickData[0]?.[1]) * 100,
//       };
  
//       const existingIndex = filteredRecent.findIndex(chart => chart.symbol === selectedSymbol);
      
//       if (existingIndex > -1) {
//         filteredRecent[existingIndex] = newEntry;
//       } else {
//         filteredRecent.unshift(newEntry);
//       }
  
//       const limited = filteredRecent.slice(0, 4);
//       localStorage.setItem("recent_charts", JSON.stringify(limited));
//     }
//   }, [selectedSymbol, candlestickData]);
  
// // Run once when component mounts
// useEffect(() => {
//   const recent = JSON.parse(localStorage.getItem("recent_charts")) || [];
//   const now = Date.now();
//   const expirationTime = 24 * 60 * 60 * 1000; // 24 hours
  
//   // If all entries are expired, remove the entire key
//   if (recent.length > 0 && recent.every(chart => (now - chart.timestamp) > expirationTime)) {
//     localStorage.removeItem("recent_charts");
//   }
// }, []);

//   return (
//     <div className="w-full p-4 bg-gray-90 text-white rounded-lg shadow-md">
//       <div className="flex items-center justify-end py-8">
//         <ButtonGradient text="Prediction" icon={<LuChartNoAxesCombined />} onClick={handlePredictionClick} />
//       </div>

//       <div className="flex items-center gap-2">
//         <div className="size-8 2xl:size-10">
//           <img src={symbolImages[selectedSymbol]} alt={selectedSymbol} className="size-full object-cover rounded-full" />
//         </div>
//         <form className="max-w-32 2xl:max-w-40">
//           <SymbolSelector selectedSymbol={selectedSymbol} onSymbolChange={handleSymbolChange} />
//         </form>
//       </div>
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-2">
//         <div className="mb-4">
//           <span className={`text-xl 2xl:text-2xl font-bold relative`}>
//             {priceLoading ? (
//               <div className="flex items-center justify-center left-4">
//                 <div className="w-6 h-6 rounded-full flex items-center justify-center bg-opacity-75">
//                   <ClipLoader color="#fff" size={20} />
//                 </div>
//               </div>
//             ) : (
//               `$${newLatestPrice.toFixed(2)}`
//             )}
//           </span>
//         </div>
//         <div className="flex justify-center space-x-3 mb-4">
//           <TimeframeButton label="1M" value="1m" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
//           <TimeframeButton label="15M" value="15m" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
//           <TimeframeButton label="30M" value="30m" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
//           <TimeframeButton label="1H" value="1h" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
//           <TimeframeButton label="1d" value="1d" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
//         </div>
//       </div>

//       {chartLoading ? (
//         <ChartLoadingSkeleton percentage={percentage} />
//       ) : (
//         <Chart options={options} series={[{ data: candlestickData }]} type="candlestick" height={400} />
//       )}
//     </div>
//   );
  
// };

// export default LiveCandlestickChart;

import React, { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import { getChartOptions } from "./ChartOptions";
import { useSelector, useDispatch } from "react-redux";
import { setSelectedSymbol } from "../../redux/slices/cryptoSlice";
import { LuChartNoAxesCombined } from "react-icons/lu";
import BTC from '../../assets/svgIcons/btc.svg';
import SOL from '../../assets/coinpng/SOL.png';
import TRUMP from '../../assets/coinpng/TRUMP.png';
import SHIB from '../../assets/coinpng/SHIB.png';
import DOGE from '../../assets/coinpng/DOGE.png';
import PEPE from '../../assets/coinpng/PEPE.png';
import TON from '../../assets/coinpng/TON.png';
import XRP from '../../assets/coinpng/XRP.png';
import ETH from '../../assets/coinpng/ETH.png';
import ClipLoader from "react-spinners/ClipLoader";
import ChartLoadingSkeleton from "../globalComponents/ChartLoadingSkeleton";
import SymbolSelector from "./SymbolSelector";
import ButtonGradient from "../../components/globalComponents/ButtonGradient";
import TimeframeButton from "../globalComponents/TimeframeButton";

// Dummy candlestick data for different symbols and timeframes
const dummyCandlestickData = {
  BTC: {
    "1m": [
      [Date.now() - 60 * 60 * 1000, 50000, 50500, 49800, 50200],
      [Date.now() - 59 * 60 * 1000, 50200, 50600, 49900, 50350],
      [Date.now() - 58 * 60 * 1000, 50350, 50700, 50000, 50400],
      [Date.now() - 57 * 60 * 1000, 50400, 50800, 50200, 50600],
      [Date.now() - 56 * 60 * 1000, 50600, 51000, 50300, 50900],
    ],
    "15m": [
      [Date.now() - 15 * 60 * 1000 * 4, 50000, 51000, 49500, 50500],
      [Date.now() - 15 * 60 * 1000 * 3, 50500, 51200, 50000, 50800],
      [Date.now() - 15 * 60 * 1000 * 2, 50800, 51500, 50300, 51000],
      [Date.now() - 15 * 60 * 1000 * 1, 51000, 52000, 50500, 51200],
    ],
    "30m": [
      [Date.now() - 30 * 60 * 1000 * 2, 50000, 51500, 49000, 51000],
      [Date.now() - 30 * 60 * 1000 * 1, 51000, 52000, 50500, 51500],
    ],
    "1h": [
      [Date.now() - 60 * 60 * 1000 * 2, 50000, 52000, 49000, 51000],
      [Date.now() - 60 * 60 * 1000 * 1, 51000, 52500, 50500, 51500],
    ],
    "1d": [
      [Date.now() - 24 * 60 * 60 * 1000 * 2, 50000, 53000, 48000, 51000],
      [Date.now() - 24 * 60 * 60 * 1000 * 1, 51000, 54000, 50000, 52000],
    ],
  },
  ETH: {
    "1m": [
      [Date.now() - 60 * 60 * 1000, 3500, 3550, 3450, 3520],
      [Date.now() - 59 * 60 * 1000, 3520, 3560, 3460, 3530],
      [Date.now() - 58 * 60 * 1000, 3530, 3570, 3470, 3540],
      [Date.now() - 57 * 60 * 1000, 3540, 3580, 3480, 3550],
      [Date.now() - 56 * 60 * 1000, 3550, 3600, 3500, 3580],
    ],
    // Add similar dummy data for other timeframes as needed
  },
  // Add more symbols (SOL, XRP, etc.) as needed
};

// Dummy latest prices for symbols
const dummyLatestPrices = {
  BTC: 50900,
  ETH: 3580,
  SOL: 150,
  XRP: 0.75,
  DOGE: 0.12,
  SHIB: 0.000015,
  PEPE: 0.000008,
  TON: 6.5,
  TRUMP: 10,
};

const LiveCandlestickChart = ({ symbolFromUrl }) => {
  const [candlestickData, setCandlestickData] = useState([]);
  const [timeframe, setTimeframe] = useState("1m");
  const [newLatestPrice, setNewLatestPrice] = useState(null);
  const [priceLoading, setPriceLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);
  const selectedSymbol = useSelector((state) => state.crypto.selectedSymbol);
  const dispatch = useDispatch();
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    // Simulate loading for chart
    const maxLoadingTime = 3000; // Reduced for demo
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsedTime = Date.now() - startTime;
      const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99);
      setPercentage(newPercentage);
      if (newPercentage >= 99) {
        clearInterval(interval);
        setChartLoading(false);
      }
    }, 100);

    // Set dummy data for selected symbol and timeframe
    const symbolData = dummyCandlestickData[selectedSymbol] || dummyCandlestickData["BTC"];
    const data = symbolData[timeframe] || symbolData["1m"];
    setCandlestickData(data);
    setNewLatestPrice(dummyLatestPrices[selectedSymbol] || dummyLatestPrices["BTC"]);
    setPriceLoading(false);

    return () => clearInterval(interval);
  }, [selectedSymbol, timeframe]);

  const symbolImages = {
    BTC: BTC,
    ETH: ETH,
    SOL: SOL,
    TRUMP: TRUMP,
    SHIB: SHIB,
    DOGE: DOGE,
    PEPE: PEPE,
    TON: TON,
    XRP: XRP,
  };

  const handleSymbolChange = (event) => {
    const newSymbol = event.target.value;
    dispatch(setSelectedSymbol(newSymbol));
    const newUrl = `${window.location.origin}${window.location.pathname}?symbol=${newSymbol}&timeframe=${timeframe}`;
    window.open(newUrl, "_blank");
  };

  const handlePredictionClick = () => {
    const predictionUrl = `${window.location.origin}/admin/predicted?coin=${selectedSymbol}`;
    window.open(predictionUrl, "_blank");
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlSymbol = symbolFromUrl || params.get("symbol") || "BTC";
    const urlTimeframe = params.get("timeframe") || "1m";
    if (urlSymbol !== selectedSymbol) {
      dispatch(setSelectedSymbol(urlSymbol));
    }
    if (urlTimeframe !== timeframe) {
      setTimeframe(urlTimeframe);
    }
  }, [dispatch, selectedSymbol, symbolFromUrl]);

  const handleTimeframeChange = (newTimeframe) => {
    setTimeframe(newTimeframe);
    setCandlestickData([]);
    setChartLoading(true);
  };

  useEffect(() => {
    if (selectedSymbol && candlestickData.length > 0) {
      const recent = JSON.parse(localStorage.getItem("recent_charts")) || [];
      const now = Date.now();
      const oneDay = 24 * 60 * 60 * 1000;
      const filteredRecent = recent.filter(chart => (now - chart.timestamp) <= oneDay);
  
      const newEntry = {
        symbol: selectedSymbol,
        series: candlestickData.slice(-30),
        icon: symbolImages[selectedSymbol],
        timestamp: now,
        change: ((candlestickData.at(-1)?.[4] - candlestickData[0]?.[1]) / candlestickData[0]?.[1]) * 100,
      };
  
      const existingIndex = filteredRecent.findIndex(chart => chart.symbol === selectedSymbol);
      if (existingIndex > -1) {
        filteredRecent[existingIndex] = newEntry;
      } else {
        filteredRecent.unshift(newEntry);
      }
  
      const limited = filteredRecent.slice(0, 4);
      localStorage.setItem("recent_charts", JSON.stringify(limited));
    }
  }, [selectedSymbol, candlestickData]);

  useEffect(() => {
    const recent = JSON.parse(localStorage.getItem("recent_charts")) || [];
    const now = Date.now();
    const expirationTime = 24 * 60 * 60 * 1000;
    if (recent.length > 0 && recent.every(chart => (now - chart.timestamp) > expirationTime)) {
      localStorage.removeItem("recent_charts");
    }
  }, []);

  const options = getChartOptions();

  return (
    <div className="w-full p-4 bg-gray-90 text-white rounded-lg shadow-md">
      <div className="flex items-center justify-end py-8">
        <ButtonGradient text="Prediction" icon={<LuChartNoAxesCombined />} onClick={handlePredictionClick} />
      </div>

      <div className="flex items-center gap-2">
        <div className="size-8 2xl:size-10">
          <img src={symbolImages[selectedSymbol]} alt={selectedSymbol} className="size-full object-cover rounded-full" />
        </div>
        <form className="max-w-32 2xl:max-w-40">
          <SymbolSelector selectedSymbol={selectedSymbol} onSymbolChange={handleSymbolChange} />
        </form>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-2">
        <div className="mb-4">
          <span className={`text-xl 2xl:text-2xl font-bold relative`}>
            {priceLoading ? (
              <div className="flex items-center justify-center left-4">
                <div className="w-6 h-6 rounded-full flex items-center justify-center bg-opacity-75">
                  <ClipLoader color="#fff" size={20} />
                </div>
              </div>
            ) : (
              `$${newLatestPrice.toFixed(2)}`
            )}
          </span>
        </div>
        <div className="flex justify-center space-x-3 mb-4">
          <TimeframeButton label="1M" value="1m" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
          <TimeframeButton label="15M" value="15m" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
          <TimeframeButton label="30M" value="30m" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
          <TimeframeButton label="1H" value="1h" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
          <TimeframeButton label="1d" value="1d" activeTimeframe={timeframe} onClick={handleTimeframeChange} />
        </div>
      </div>

      {chartLoading ? (
        <ChartLoadingSkeleton percentage={percentage} />
      ) : (
        <Chart options={options} series={[{ data: candlestickData }]} type="candlestick" height={400} />
      )}
    </div>
  );
};

export default LiveCandlestickChart;