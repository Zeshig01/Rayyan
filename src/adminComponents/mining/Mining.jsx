import React, { useState, useEffect, useRef } from "react";
import Select from "react-select";
import { Chart as ChartJS, DoughnutController, ArcElement } from "chart.js";

// Register Chart.js components
ChartJS.register(DoughnutController, ArcElement);

// Coin icons (replace with your actual paths)
import BTC from '../../assets/svgIcons/btc.svg';
import ETH from '../../assets/coinpng/ETH.png';
import SOL from '../../assets/coinpng/SOL.png';
import XRP from '../../assets/coinpng/XRP.png';
import DOGE from '../../assets/coinpng/DOGE.png';

// Coin options for the dropdown
const coinOptions = [
  { value: 'BTC', label: 'Bitcoin (BTC)', icon: BTC },
  { value: 'ETH', label: 'Ethereum (ETH)', icon: ETH },
  { value: 'SOL', label: 'Solana (SOL)', icon: SOL },
  { value: 'XRP', label: 'XRP (XRP)', icon: XRP },
  { value: 'DOGE', label: 'Dogecoin (DOGE)', icon: DOGE },
];

const MiningDashboard = () => {
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [isMining, setIsMining] = useState(false);
  const [hashRate, setHashRate] = useState(0);
  const [progress, setProgress] = useState(0);
  const chartRef = useRef(null);
  const canvasRef = useRef(null);

  // Simulate mining process
  useEffect(() => {
    let interval;
    if (isMining) {
      interval = setInterval(() => {
        setHashRate((Math.random() * 100 + 50).toFixed(2)); // Random hash rate
        setProgress((prev) => Math.min(prev + Math.random() * 5, 100)); // Progress up to 100%
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isMining]);

  // Initialize Chart.js gauge
  useEffect(() => {
    if (canvasRef.current) {
      chartRef.current = new ChartJS(canvasRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Progress'],
          datasets: [{
            data: [progress, 100 - progress],
            backgroundColor: ['#3B82F6', '#1F2937'],
            borderWidth: 0,
          }],
        },
        options: {
          circumference: 180,
          rotation: -90,
          cutout: '80%',
          plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
          },
        },
      });
    }
    return () => {
      if (chartRef.current) chartRef.current.destroy();
    };
  }, []);

  // Update chart when progress changes
  useEffect(() => {
    if (chartRef.current) {
      chartRef.current.data.datasets[0].data = [progress, 100 - progress];
      chartRef.current.update();
    }
  }, [progress]);

  const handleStartMining = () => {
    if (!selectedCoin) {
      alert('Please select a cryptocurrency to mine.');
      return;
    }
    setIsMining(true);
    setProgress(0);
    setHashRate(0);
  };

  const handleStopMining = () => {
    setIsMining(false);
    setHashRate(0);
  };

  // Custom styles for react-select
  const customSelectStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: '#1F2937',
      borderColor: '#3B82F6',
      color: '#fff',
      padding: '0.5rem',
      borderRadius: '0.5rem',
      boxShadow: 'none',
      '&:hover': { borderColor: '#60A5FA' },
    }),
    singleValue: (provided) => ({
      ...provided,
      color: '#fff',
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: '#1F2937',
      borderRadius: '0.5rem',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#3B82F6' : '#1F2937',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      padding: '0.75rem',
      '&:hover': { backgroundColor: '#374151' },
    }),
  };

  // Custom option renderer for react-select
  const formatOptionLabel = ({ label, icon }) => (
    <div className="flex items-center gap-2">
      <img src={icon} alt={label} className="w-6 h-6 rounded-full" />
      <span>{label}</span>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-900 text-white">
      <div className="w-full max-w-4xl bg-gray-800 rounded-xl shadow-2xl p-8 animate-glow">
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          Cryptocurrency Mining Dashboard
        </h1>

        {/* Coin Selector */}
        <div className="mb-8">
          <label className="block text-lg font-medium mb-2">Select Cryptocurrency</label>
          <Select
            options={coinOptions}
            value={selectedCoin}
            onChange={setSelectedCoin}
            formatOptionLabel={formatOptionLabel}
            styles={customSelectStyles}
            placeholder="Choose a coin to mine..."
            isSearchable
          />
        </div>

        {/* Mining Button */}
        <div className="flex justify-center mb-8">
          {isMining ? (
            <button
              onClick={handleStopMining}
              className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-md transition duration-300"
            >
              Stop Mining
            </button>
          ) : (
            <button
              onClick={handleStartMining}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-lg shadow-md transition duration-300 animate-glow"
            >
              Start Mining
            </button>
          )}
        </div>

        {/* Mining Status */}
        {isMining && (
          <div className="bg-gray-700 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">
              Mining {selectedCoin?.label || 'Selected Coin'}
            </h2>
            <div className="flex flex-col md:flex-row gap-6">
              {/* Progress Gauge */}
              <div className="flex-1">
                <canvas ref={canvasRef} className="w-full max-w-xs mx-auto"></canvas>
                <p className="text-center mt-2">Mining Progress: {progress.toFixed(1)}%</p>
              </div>
              {/* Mining Stats */}
              <div className="flex-1 space-y-4">
                <p>Hash Rate: <span className="font-bold">{hashRate} MH/s</span></p>
                <p>Coin: <span className="font-bold">{selectedCoin?.label || 'N/A'}</span></p>
                <p>Status: <span className="font-bold text-green-400">Active</span></p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MiningDashboard;

// Inline CSS for glow effect
const styles = `
  @keyframes glow {
    0% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
    50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
    100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
  }
  .animate-glow {
    animation: glow 2s ease-in-out infinite;
  }
`;

// Inject styles into the document
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);