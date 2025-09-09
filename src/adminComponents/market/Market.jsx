import MarketsOverview from "./MarketsOverview";
import LiveCandlestickChart from "./LiveCandlestickChart";
import { useRef } from "react";
import { useSearchParams } from "react-router-dom";

const Market = () => {
  const chartRef = useRef(null);
  const [searchParams] = useSearchParams();
  const symbolFromUrl = searchParams.get("symbol");

  const scrollToChart = () => {
    if (chartRef.current) {
      chartRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="text-white">
      <div className="w-[95%] mx-auto" ref={chartRef}>
        <LiveCandlestickChart symbolFromUrl={symbolFromUrl} />
      </div>

      <div className="table w-[93%] mx-auto mt-4 bg-[var(--bdSecondary)] p-8 rounded-lg mb-12">
        <MarketsOverview onScrollToChart={scrollToChart} />
      </div>
    </div>
  );
};

export default Market;