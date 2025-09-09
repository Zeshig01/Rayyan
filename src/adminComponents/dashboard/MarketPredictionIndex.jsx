// import React, { useEffect, useRef, useState } from "react";
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { Skeleton } from "@mui/material";
// import { useSelector } from "react-redux";
// import { toast } from "react-toastify";
// import BuySubcription from "./BuySubcription";
// import ClipLoader from "react-spinners/ClipLoader";
// import { endpoints } from "../../constraints/apiConfig";

// const MarketPredictionIndex = () => {
//   const startTimeRef = useRef(null);
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error] = useState(null);
//   const [percentage, setPercentage] = useState(0);
//   const isActiveSubscription = useSelector((state) => state.auth.user?.is_active_subscription);
//   const token = useSelector((state) => state.auth.accessToken);

//   // Key for localStorage
//   const STORAGE_KEY = 'marketPredictionData';

//   useEffect(() => {
//     if (!loading || !startTimeRef.current) return;
//     const maxLoadingTime = 5000;
//     const interval = setInterval(() => {
//       const elapsedTime = Date.now() - startTimeRef.current;
//       const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99);
//       setPercentage(newPercentage);
//     }, 100);
//     return () => clearInterval(interval);
//   }, [loading]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         startTimeRef.current = Date.now();
//         setLoading(true);
        
//         // First check if we have cached data
//         const cachedData = localStorage.getItem(STORAGE_KEY);
//         if (cachedData) {
//           const parsedData = JSON.parse(cachedData);
//           // Check if cached data is not too old (e.g., 1 hour)
//           if (Date.now() - parsedData.timestamp < 3600000) {
//             setData(parsedData.data);
//             setLoading(false);
//             return;
//           }
//         }

//         // If no cached data or it's expired, fetch fresh data
//         const response = await fetch(endpoints.getMarketIndex, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });
        
//         if (!response.ok) {
//           throw new Error("Network response was not ok");
//         }
        
//         const result = await response.json();
//         setData(result);
        
//         // Save to localStorage with timestamp
//         localStorage.setItem(STORAGE_KEY, JSON.stringify({
//           data: result,
//           timestamp: Date.now()
//         }));
//       } catch (err) {
//         console.log(err)
//         toast.error("Failed to fetch market data");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (token) {
//       fetchData();
//     } else {
//       toast.error("No token found. Please log in.");
//       setLoading(false);
//       setPercentage(100);
//     }

//     // Cleanup function to clear the interval if component unmounts
//     return () => {
//       if (startTimeRef.current) {
//         clearInterval(startTimeRef.current);
//       }
//     };
//   }, [token]); // Only re-run if token changes

//   // Clear cached data when user logs out
//   useEffect(() => {
//     if (!token) {
//       localStorage.removeItem(STORAGE_KEY);
//     }
//   }, [token]);

//   if (loading) {
//     return (
//       <div className="relative py-20 flex flex-col justify-center items-center gap-8 min-h-[300px]">
//         <ClipLoader color="#FFFFFF" size={80} />
//         <span style={{ color: "white", fontSize: "16px" }}>
//           Loading: {Math.round(percentage)}%
//         </span>
//       </div>
//     );
//   }

//   if (!isActiveSubscription) {
//     return (
//       <div className="relative py-8">
//         <div className="w-[90%] mx-auto">
//           <BuySubcription height='300px' />
//         </div>
//       </div>
//     );
//   }

//   if (error) return <p className="min-h-96 p-8">Error: {error.message}</p>;
//   if (!data) return <p>No data available</p>;

//   const chartData = data.bin_centers.map((x, i) => ({ x: x, y: data.hist_smooth[i] }));
//   const negativeData = chartData.filter((item) => item.x < 0);
//   const positiveData = chartData.filter((item) => item.x >= 0);

//   return (
//     <div className="relative bg-[#202F3B] p-8 space-y-6 rounded-2xl h-full shadow-md shadow-white/30">
//       <h2 className="text-sm md:text-lg 2xl:text-2xl font-light mb-4">
//         Distribution of the market prediction of Percentage change in price
//       </h2>
//       <div className="h-[250px] 2xl:h-[420px]">
//         <ResponsiveContainer width="100%" height="100%">
//           <AreaChart data={chartData}>
//             <XAxis 
//               dataKey="x" 
//               tick={{ fill: "#D0D0D0" }} 
//               domain={[-6, 6]} 
//               type="number" 
//               scale="linear" 
//               ticks={[-6, -3, 0, 3, 6]} 
//               tickFormatter={(value) => `${value}%`} 
//               interval={0}
//             />
//             <YAxis hide />
//             <Tooltip />
//             <Area 
//               type="monotone" 
//               dataKey="y" 
//               stroke="#C54B4C" 
//               fill="#C54B4C" 
//               fillOpacity={0.7} 
//               data={negativeData}
//             />
//             <Area 
//               type="monotone" 
//               dataKey="y" 
//               stroke="#39A49E" 
//               fill="#39A49E" 
//               fillOpacity={0.7} 
//               data={positiveData}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//       <p className="text-center text-sm md:text-lg 2xl:text-3xl font-bold">
//         Market Prediction Index
//       </p>
//     </div>
//   );
// };

// export default MarketPredictionIndex;

import React, { useEffect, useRef, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "react-toastify";
import ClipLoader from "react-spinners/ClipLoader";
import BuySubcription from "./BuySubcription";
import { useSelector } from "react-redux";
import { endpoints } from "../../constraints/apiConfig";

const MarketPredictionIndex = () => {
  const startTimeRef = useRef(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [percentage, setPercentage] = useState(0);
  // const token = useSelector((state) => state.auth.accessToken);
  const token = localStorage.getItem("token"); // Get token directly from localStorage


  const STORAGE_KEY = 'marketPredictionData';

  useEffect(() => {
    if (!loading || !startTimeRef.current) return;
    const maxLoadingTime = 5000;
    const interval = setInterval(() => {
      const elapsedTime = Date.now() - startTimeRef.current;
      const newPercentage = Math.min((elapsedTime / maxLoadingTime) * 100, 99);
      setPercentage(newPercentage);
    }, 100);
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        startTimeRef.current = Date.now();
        setLoading(true);

        // Check cached data
        const cachedData = localStorage.getItem(STORAGE_KEY);
        if (cachedData) {
          const parsedData = JSON.parse(cachedData);
          if (Date.now() - parsedData.timestamp < 3600000) {
            setData(parsedData.data);
            setLoading(false);
            return;
          }
        }

        const response = await fetch(endpoints.getMarketIndex, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Network response was not ok");

        const result = await response.json();
        setData(result);

        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          data: result,
          timestamp: Date.now(),
        }));
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch market data");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchData();
    } else {
      toast.error("No token found. Please log in.");
      setLoading(false);
      setPercentage(100);
    }

    return () => {
      if (startTimeRef.current) clearInterval(startTimeRef.current);
    };
  }, [token]);

  useEffect(() => {
    if (!token) localStorage.removeItem(STORAGE_KEY);
  }, [token]);

  if (loading) {
    return (
      <div className="relative py-20 flex flex-col justify-center items-center gap-8 min-h-[300px]">
        <ClipLoader color="#FFFFFF" size={80} />
        <span style={{ color: "white", fontSize: "16px" }}>
          Loading: {Math.round(percentage)}%
        </span>
      </div>
    );
  }

  // Show chart if token exists, else show message to login
  if (!token) {
    return (
      <div className="relative py-8">
        <p className="text-center text-white">Please log in to view the Market Prediction Index</p>
      </div>
    );
  }

  if (!data) return <p>No data available</p>;

  const chartData = data.bin_centers.map((x, i) => ({ x: x, y: data.hist_smooth[i] }));
  const negativeData = chartData.filter((item) => item.x < 0);
  const positiveData = chartData.filter((item) => item.x >= 0);

  return (
    <div className="relative bg-[#202F3B] p-8 space-y-6 rounded-2xl h-full shadow-md shadow-white/30">
      <h2 className="text-sm md:text-lg 2xl:text-2xl font-light mb-4">
        Distribution of the market prediction of Percentage change in price
      </h2>
      <div className="h-[250px] 2xl:h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <XAxis 
              dataKey="x" 
              tick={{ fill: "#D0D0D0" }} 
              domain={[-6, 6]} 
              type="number" 
              scale="linear" 
              ticks={[-6, -3, 0, 3, 6]} 
              tickFormatter={(value) => `${value}%`} 
              interval={0}
            />
            <YAxis hide />
            <Tooltip />
            <Area type="monotone" dataKey="y" stroke="#C54B4C" fill="#C54B4C" fillOpacity={0.7} data={negativeData} />
            <Area type="monotone" dataKey="y" stroke="#39A49E" fill="#39A49E" fillOpacity={0.7} data={positiveData} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-center text-sm md:text-lg 2xl:text-3xl font-bold">
        Market Prediction Index
      </p>
    </div>
  );
};

export default MarketPredictionIndex;
