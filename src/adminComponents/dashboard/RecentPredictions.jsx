import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Chart from 'react-apexcharts';
import { useGetPredictionDataQuery } from "../../redux/slices/apiSlice";

const RecentPredictions = () => {
  const [recentCharts, setRecentCharts] = useState([]);
  const navigate = useNavigate(); // Hook to navigate to different routes

  useEffect(() => {
    const storedCharts = JSON.parse(localStorage.getItem("recent_charts")) || [];
    setRecentCharts(storedCharts);
  }, []);

  // Default options for the chart
  const chartOptions = {
    chart: {
      type: 'candlestick',
      height: 350,
      background: '#0e1117',
      toolbar: { show: false }
    },
    plotOptions: {
      candlestick: {
        colors: { upward: '#00FF00', downward: '#FF0000'},
        wick: { useFillColor: true }
      }
    },
    xaxis: {
      type: 'datetime',
      labels: { 
        style: { colors: '#ccc' },
        formatter: function(value) {
          return new Date(value).toLocaleTimeString();
        }
      }
    },
    yaxis: {
      tooltip: { enabled: true },
      labels: { style: { colors: '#ccc' } }
    },
    tooltip: {
      theme: 'dark',
      x: {
        formatter: function(val) {
          return new Date(val).toLocaleString();
        }
      }
    },
    grid: {
      borderColor: '#333'
    }
  };

  // Function to format the series data for ApexCharts
  const formatSeriesData = (series) => {
    return series.map(item => ({
      x: new Date(item[0]), // timestamp is first element
      y: [item[1], item[2], item[3], item[4]] // [open, high, low, close]
    }));
  };

  // Function to handle the coin card click and navigate to the market page
  const handleCoinSelect = (coinSymbol) => {
    navigate(`/admin/market?symbol=${coinSymbol}&timeframe=1m`);
  };

  console.log("Recent Charts:", recentCharts);

  const { data: response, } = useGetPredictionDataQuery();
  const predictedData = response?.predictions?.predictions || [];

  const lastPredictionTime = predictedData?.length > 0
  ? new Date(predictedData[predictedData.length - 1].time).toLocaleString()
  : "No predictions yet";

 
  return (
    <div className="py-4 space-y-4">
      <h3 className='text-lg 2xl:text-2xl font-semibold text-white'>Recent Predictions</h3>
      <p className="text-sm text-gray-400 mb-2">
  Last Prediction Time: <span className="text-white">{lastPredictionTime}</span>
</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"> 
        {recentCharts.map((chart, index) => (
          <div  key={index}  className="bg-[var(--bdSecondary)] p-4 rounded-xl cursor-pointer"
            onClick={() => handleCoinSelect(chart.symbol)} 
          >
            <div className="flex items-center justify-between gap-4">
              <div className="w-full flex items-center justify-between text-xs gap-1">
                <div className="flex items-center gap-2">
                  <img src={chart.icon} alt={chart.symbol} className="size-6" />
                  <span className='text-lg text-[#F7931A] mt-1'>{chart.symbol}</span>  
                </div>
                <div className="flex flex-col items-center">
                  <span className=''> {new Date(chart.timestamp).toLocaleTimeString()} </span>
                  <span className={chart.change >= 0 ? 'text-[#32D777]' : 'text-red-500'}>{chart.change >= 0 ? '+' : ''}{chart.change.toFixed(2)}%</span>
                </div>
              </div>
            </div>
            <div className="chart mt-4">
              <Chart  options={chartOptions}  series={[{ data: formatSeriesData(chart.series) }]}  type="candlestick"  height={230}  />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPredictions;
