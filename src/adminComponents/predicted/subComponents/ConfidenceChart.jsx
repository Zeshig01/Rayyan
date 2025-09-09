import React from "react";
import ReactApexChart from "react-apexcharts";
import { HiArrowTrendingUp } from "react-icons/hi2";

const ApexChart = ({ confidencePercent, direction }) => {
  const confidenceValue = confidencePercent !== undefined ? confidencePercent : 90;
  const remainingValue = 100 - confidenceValue;

  const chartColor = direction === "Bullish" ? "#32D777" : "#FF0000";

  const [state] = React.useState({
    series: [confidenceValue, remainingValue],
    options: {
      chart: {
        width: 200,
        height: 200,
        type: "donut",
        background: "transparent",
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: 0,
      },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              total: {
                show: true,
                showAlways: true,
                label: `${confidenceValue.toFixed(2)}%`,
                formatter: function () {
                  return ``; // Empty to avoid duplicate text
                },
                fontSize: "20px",
                fontWeight: "bold",
                color: "#FFFFFF",
              },
            },
            size: "70%",
          },
          expandOnClick: false,
          borderRadius: 10,
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: 200, height: 200 },
            legend: { show: false },
          },
        },
      ],
      legend: {
        show: false,
        position: "right",
        offsetY: 0,
        height: 200,
      },
      colors: [chartColor, "#929090"], // Dynamic color for confidence, gray for remaining
      labels: ["Confidence", "Remaining"],
    },
  });

  return (
    <div className="chart-wrap">
      <ReactApexChart
        options={state.options}
        series={state.series}
        type="donut"
        width={200}
        height={200}
      />
    </div>
  );
};

const ConfidenceChart = ({ predictionData, actualPrice }) => {
  const confidencePercentage = parseFloat(predictionData.confidence_percentage) || 90;
  const predictedPrice = predictionData.predicted_price || 0;
  const direction = predictedPrice > actualPrice ? "Bullish" : "Bearish";

  return (
    <div>
      <div className="p-3 bg-[#111111] rounded-xl">
        <div
          className={`flex items-center gap-2 ${
            predictedPrice > actualPrice ? "text-[#32D777]" : "text-red-500"
          }`}
        >
          <strong>{direction}</strong>
          <span className="text-2xl">
            <HiArrowTrendingUp />
          </span>
        </div>
        <div className="flex justify-center">
          <ApexChart confidencePercent={confidencePercentage} direction={direction} />
        </div>
        <div className="text-center">
          <span className="font-semibold">Trade Confidence</span>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceChart;