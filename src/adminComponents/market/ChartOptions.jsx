// chartOptions.js
export const getChartOptions = (customOptions = {}) => ({
  
    chart: {
      type: "candlestick",
      toolbar: { show: true }, 
      zoom: {
        enabled: true, 
        type: "x", 
        autoScaleYaxis: true,
      },
      scrollbar: {
        enabled: true, 
        height: 20, 
      },
      ...customOptions.chart,
    
    },
    xaxis: {
      type: "datetime",
      labels: { style: { colors: "#ffffff" } },
      
      ...customOptions.xaxis, 
    },
    yaxis: {
      opposite: true,
      labels: { style: { colors: "#ffffff" } },
      ...customOptions.yaxis, 
    },
    plotOptions: {
      candlestick: {
        colors: {
          upward: "#00E396",
          downward: "#FF4560",
        },
      },
      ...customOptions.plotOptions, 
        },
    grid: {
      borderColor: "rgba(211, 211, 211, 0.2)",
      ...customOptions.grid,
    },
    tooltip: {
      theme: "dark",
      style: {
        fontSize: "12px",
        fontFamily: "Arial",
      },
      y: {
        formatter: (val) => `$${val.toFixed(2)}`,
        title: {
          formatter: () => "Price",
          style: {
            color: "#fff",
            background: "#333",
          },
        },
      },
      ...customOptions.tooltip, 
    },
  });


