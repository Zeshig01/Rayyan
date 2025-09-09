export const getChartOptions = (timeframe) => {
    // Determine x-axis format based on timeframe
    let xAxisFormat = 'HH:mm';
    if (timeframe === '1d') xAxisFormat = 'MMM dd';
    else if (timeframe === '1h') xAxisFormat = 'HH:mm';
    else xAxisFormat = 'HH:mm:ss';
  
    return {
      chart: {
        type: 'candlestick',
        height: '100%',
        background: 'transparent',
        toolbar: { show: false },
        zoom: { enabled: false },
        animations: { enabled: false }
      },
      plotOptions: {
        candlestick: {
          colors: {
            upward: '#00B746',
            downward: '#EF403C'
          },
          wick: {
            useFillColor: true
          }
        }
      },
      xaxis: {
        type: 'datetime',
        labels: { 
          style: { colors: '#9CA3AF' },
          format: xAxisFormat,
          datetimeUTC: false
        },
        axisBorder: { show: false },
        axisTicks: { show: false },
        tooltip: { enabled: false }
      },
      yaxis: {
        tooltip: { enabled: true },
        labels: { 
          style: { colors: '#9CA3AF' },
          formatter: (value) => value.toFixed(2)
        }
      },
      tooltip: {
        theme: 'dark',
        x: {
          format: 'dd MMM yyyy HH:mm:ss'
        }
      },
      grid: {
        borderColor: '#374151',
        strokeDashArray: 4,
        padding: {
          top: 0,
          right: 0,
          bottom: 0,
          left: 0
        }
      },
      responsive: [{
        breakpoint: 768,
        options: {
          chart: {
            height: 200
          }
        }
      }]
    };
  };