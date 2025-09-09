import React, { useState, useEffect } from "react";
import FearandGear from "../../assets/market/FearandGear2.svg";
import MarketPredictionIndex from "./MarketPredictionIndex"; 
import ClipLoader from "react-spinners/ClipLoader";
import { useSelector } from "react-redux"; 
import { toast } from "react-toastify";
import { endpoints } from "../../constraints/apiConfig";
// import RecentPredictions from "./RecentPredictions";

const Dashboard = () => {
  const [indexValue, setIndexValue] = useState(null); 
  const [loading, setLoading] = useState(true); 

  const token = useSelector((state) => state.auth.accessToken);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(endpoints.getFgChart, {
          headers: { Authorization: `Bearer ${token}`,},
        });
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setIndexValue(data.index_value); 
      } catch (error) {
        toast.error("Error fetching data:", error);
      } finally {
        setLoading(false); 
      }
    };

    if (token) {
      fetchData();
    } else {
      toast.error("No token found. Please log in.");
      setLoading(false); 
    }
  }, [token]); 

  return (
    <div className="text-white p-6 min-h-screen ">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch justify-center max-w-[95%] mx-auto my-8">
        <div className="bg-[#202f3b] shadow-md shadow-white/30 p-10 rounded-2xl h-full max-h-[430px] 2xl:max-h-[650px] flex flex-col justify-between ">
          <h2 className="text-sm md:text-lg 2xl:text-2xl font-light mb-4">Comprehensive Crypto Market Sentiment Analysis Based on Fear and Greed Indicators</h2>
          <div className="relative flex-1 ">
            <div className="size-[80%] m-auto mt-12 2xl:mt-20">
              <img src={FearandGear} alt="Fear and Greed" className="w-full h-full object-contain rounded-lg" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              {loading ? (
                <ClipLoader color="#ffffff" size={50} />
              ) : (
                <span className="text-4xl 2xl:text-6xl font-bold text-white">{indexValue}</span>
              )}
            </div>
          </div>
        </div>
        <div className="h-full max-h-[430px] 2xl:max-h-[650px] ">
          <MarketPredictionIndex />
        </div>
      </div>
      <div className="max-w-[95%] mx-auto mt-12">
        {/* <RecentPredictions /> */}
      </div>
    </div>
  );
};

export default Dashboard;