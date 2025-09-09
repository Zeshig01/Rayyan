// import { createSlice } from '@reduxjs/toolkit';
// import { endpoints } from '../../constraints/apiConfig';

// // Get initial symbol from URL
// const getInitialSymbol = () => {
//   if (typeof window !== 'undefined') {
//     const params = new URLSearchParams(window.location.search);
//     return params.get("symbol") || 'BTC';
//   }
//   return 'BTC';
// };

// const cryptoSlice = createSlice({
//   name: 'crypto',
//   initialState: {
//     selectedSymbol: getInitialSymbol(),
//     cryptoData: [],
//     isWsConnected: false,
//   },
//   reducers: {
//     setSelectedSymbol: (state, action) => {
//       state.selectedSymbol = action.payload;
//     },
//     setCryptoData: (state, action) => {
//       state.cryptoData = action.payload;
//     },
//     setWsConnected: (state, action) => {
//       state.isWsConnected = action.payload;
//     },
//   },
// });

// // Export the actions
// export const { setSelectedSymbol, setCryptoData, setWsConnected } = cryptoSlice.actions;

// // Thunk to manage WebSocket
// export const setupWebSocket = () => (dispatch) => {
//   const ws = new WebSocket(endpoints.marketBinanceData);

//   ws.onopen = () => {
//     console.log("WebSocket Connected");
//     dispatch(setWsConnected(true));
//   };

//   ws.onmessage = (event) => {
//     const response = JSON.parse(event.data);
//     // console.log("WebSocket Data:", response);
//     if (response.symbols) {
//       const allowedCoins = ["BTC", "SOL", "TRUMP", "SHIB", "DOGE", "PEPE", "TON", "ETH", "XRP"];
//       const filteredData = response.symbols
//         .filter((coin) => allowedCoins.includes(coin.name))
//         .map((coin) => ({
//           ...coin,
//           market_cap: parseFloat(coin.market_cap.replace(/[^0-9.-]+/g, "")),
//           "24h_volume": parseFloat(coin["24h_volume"].replace(/[^0-9.-]+/g, "")),
//         }));
//       dispatch(setCryptoData(filteredData));
//     }
//   };

//   ws.onerror = (error) => {
//     console.error("WebSocket Error:", error);
//   };

//   ws.onclose = () => {
//     console.log("WebSocket Disconnected");
//     dispatch(setWsConnected(false));
//   };

//   return () => ws.close(); // Cleanup function
// };

// // Export the reducer as default
// export default cryptoSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';
import { endpoints } from '../../constraints/apiConfig';

const getInitialSymbol = () => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const symbol = params.get("symbol") || 'BTC';
    return symbol.replace('USDT', ''); // Strip USDT for consistency
  }
  return 'BTC';
};

const cryptoSlice = createSlice({
  name: 'crypto',
  initialState: {
    selectedSymbol: getInitialSymbol(),
    cryptoData: [],
    isWsConnected: false,
  },
  reducers: {
    setSelectedSymbol: (state, action) => {
      state.selectedSymbol = action.payload;
    },
    setCryptoData: (state, action) => {
      state.cryptoData = action.payload;
    },
    setWsConnected: (state, action) => {
      state.isWsConnected = action.payload;
    },
  },
});

export const { setSelectedSymbol, setCryptoData, setWsConnected } = cryptoSlice.actions;

export const setupWebSocket = () => (dispatch) => {
  const ws = new WebSocket(endpoints.marketBinanceData);
  ws.onopen = () => {
    console.log("WebSocket Connected");
    dispatch(setWsConnected(true));
  };
  ws.onmessage = (event) => {
    const response = JSON.parse(event.data);
    if (response.symbols) {
      const allowedCoins = ["BTC", "SOL", "TRUMP", "SHIB", "DOGE", "PEPE", "TON", "ETH", "XRP"];
      const filteredData = response.symbols
        .filter((coin) => allowedCoins.includes(coin.name))
        .map((coin) => ({
          ...coin,
          market_cap: parseFloat(coin.market_cap.replace(/[^0-9.-]+/g, "")),
          "24h_volume": parseFloat(coin["24h_volume"].replace(/[^0-9.-]+/g, "")),
        }));
      dispatch(setCryptoData(filteredData));
    }
  };
  ws.onerror = (error) => {
    console.error("WebSocket Error:", error);
  };
  ws.onclose = () => {
    console.log("WebSocket Disconnected");
    dispatch(setWsConnected(false));
  };
  return () => ws.close();
};

export default cryptoSlice.reducer;

