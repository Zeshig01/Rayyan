import React from "react";
import Chart from "react-apexcharts";

const MarketPredictionChart = () => {
  const options = {
    chart: {
      type: "bar",
      stacked: true,
      toolbar: { show: false },
    },
    colors: ["#E74C3C", "#1ABC9C"],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "80%",
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: ["-6%", "-3%", "0%", "3%", "6%"],
      title: { text: "Percentage Change" },
    },
    yaxis: { title: { text: "Market Predictions" } },
    tooltip: { shared: true, intersect: false },
    legend: { show: false },
  };

  const series = [
    {
      name: "Sell",
      data: [30, 80, 100, 50, 20],
    },
    {
      name: "Buy",
      data: [20, 50, 80, 100, 60],
    },
  ];

  return (
    <div>
      <h2 className="text-center">Market Prediction Index</h2>
      <Chart options={options} series={series} type="bar" height={400} />
    </div>
  );
};

export default MarketPredictionChart;
