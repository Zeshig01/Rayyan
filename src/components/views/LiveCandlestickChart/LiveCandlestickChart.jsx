
import React, { useEffect, useState, useRef } from "react";
import Chart from "react-apexcharts";

const LiveCandlestickChart = () => {
  const [candlestickData, setCandlestickData] = useState([]);
  const [latestPrice, setLatestPrice] = useState(null);
  const ws = useRef(null);
  const reconnectTimer = useRef(null);
  const chartRef = useRef(null);

  const connectWebSocket = () => {
    ws.current = new WebSocket("ws://127.0.0.1:8000/ws/binance/?symbol=ETHUSDT&timeframes=1m");

    ws.current.onopen = () => console.log("✅ WebSocket Connected");

    ws.current.onmessage = (event) => {
      console.log("📩 WebSocket Raw Data Received:", event.data);
      const jsonData = JSON.parse(event.data);
      console.log("📊 Parsed JSON Data:", jsonData);

      // Handle historical data (array of candles)
      if (jsonData.historical_data && jsonData.historical_data["1m"]) {
        const newCandles = jsonData.historical_data["1m"].map((candle) => {
          if (!candle.timestamp || !candle.open || !candle.high || !candle.low || !candle.close) {
            console.log("⚠ Invalid historical candlestick data format for candle:", candle);
            return null;
          }
          return [
            candle.timestamp,
            parseFloat(candle.open),
            parseFloat(candle.high),
            parseFloat(candle.low),
            parseFloat(candle.close),
          ];
        }).filter(candle => candle !== null);

        if (newCandles.length === 0) {
          console.log("⚠ No valid historical candles to process");
          return;
        }

        setCandlestickData((prevData) => {
          const combinedData = [...prevData, ...newCandles];
          const uniqueData = Array.from(new Map(combinedData.map(c => [c[0], c])).values());
          const updatedData = uniqueData.slice(-100); // Keep last 100 candles
          if (chartRef.current) {
            chartRef.current.chart.updateSeries([{ data: updatedData }]);
          }
          console.log("📈 Updated Historical Candlestick Data:", updatedData);
          return updatedData;
        });

        const lastCandle = newCandles[newCandles.length - 1];
        setLatestPrice(lastCandle[4]);
        console.log("💰 Latest Price from Historical Data:", lastCandle[4]);
      }
      // Handle real-time candle update (single candle object)
      else if (jsonData.timestamp && jsonData.open && jsonData.high && jsonData.low && jsonData.close) {
        const newCandle = [
          jsonData.timestamp,
          parseFloat(jsonData.open),
          parseFloat(jsonData.high),
          parseFloat(jsonData.low),
          parseFloat(jsonData.close),
        ];

        setCandlestickData((prevData) => {
          const filteredData = prevData.filter(c => c[0] !== newCandle[0]); // Remove duplicate
          const updatedData = [...filteredData, newCandle].slice(-100); // Keep last 100
          if (chartRef.current) {
            chartRef.current.chart.updateSeries([{ data: updatedData }]);
          }
          console.log("📈 Updated Real-Time Candlestick Data:", updatedData);
          return updatedData;
        });

        setLatestPrice(newCandle[4]);
        console.log("💰 Latest Price from Real-Time Update:", newCandle[4]);
      } else {
        console.log("⚠ Unrecognized WebSocket message format");
      }
    };

    ws.current.onerror = (error) => {
      console.error("❌ WebSocket Error:", error);
      ws.current.close();
    };

    ws.current.onclose = (event) => {
      console.warn("⚠ WebSocket Disconnected. Reconnecting in 5 seconds...");
      if (event.code !== 1000) {
        clearTimeout(reconnectTimer.current);
        reconnectTimer.current = setTimeout(connectWebSocket, 5000);
      }
    };
  };

  useEffect(() => {
    connectWebSocket();
    return () => {
      ws.current?.close();
      clearTimeout(reconnectTimer.current);
    };
  }, []);

  const options = {
    chart: { type: "candlestick", background: "#1e1e1e", toolbar: { show: false } },
    xaxis: { type: "datetime", labels: { style: { colors: "#ffffff" } } },
    yaxis: { labels: { style: { colors: "#ffffff" } } },
    plotOptions: { candlestick: { colors: { upward: "#00E396", downward: "#FF4560" } } },
    grid: { borderColor: "rgba(211, 211, 211, 0.2)" },
  };

  return (
    <div className="w-full p-4 bg-gray-900 text-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-2 text-center">📈 Live ETH/USDT Candlestick Chart</h2>
      <p className="text-center text-sm mb-4">This chart updates every minute with real-time ETH price movements.</p>
      <div className="text-center mb-4">
        <span className="text-lg font-semibold">Latest Price: </span>
        <span className={`text-lg font-bold ${latestPrice ? "text-green-400" : "text-red-400"}`}>
          {latestPrice ? `$${latestPrice.toFixed(2)}` : "Loading..."}
        </span>
      </div>
      <Chart
        ref={chartRef}
        options={options}
        series={[{ data: candlestickData }]}
        type="candlestick"
        height={400}
      />
    </div>
  );
};

export default LiveCandlestickChart;