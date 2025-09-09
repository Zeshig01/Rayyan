// import { useEffect } from "react";
// import * as React from 'react';
// import Skeleton from '@mui/material/Skeleton';
// import DataTable from "react-data-table-component";
// import { useDispatch, useSelector } from "react-redux";
// import { setSelectedSymbol, setupWebSocket } from "../../redux/slices/cryptoSlice";

// import BTC from '../../assets/svgIcons/btc.svg';
// import SOL from '../../assets/coinpng/SOL.png';
// import TRUMP from '../../assets/coinpng/TRUMP.png';
// import SHIB from '../../assets/coinpng/SHIB.png';
// import DOGE from '../../assets/coinpng/DOGE.png';
// import PEPE from '../../assets/coinpng/PEPE.png';
// import TON from '../../assets/coinpng/TON.png';
// import ETH from '../../assets/coinpng/ETH.png';
// import XRP from '../../assets/coinpng/XRP.png';

// const cryptoIcons = {
//   BTC: BTC,
//   SOL: SOL,
//   TRUMP: TRUMP,
//   SHIB: SHIB,
//   DOGE: DOGE,
//   PEPE: PEPE,
//   TON: TON,
//   ETH: ETH,
//   XRP: XRP,
// };

// const formatNumber = (num) => {
//   if (num >= 1e9) {
//     return `$${(num / 1e9).toFixed(2)}B`;
//   } else if (num >= 1e6) {
//     return `$${(num / 1e6).toFixed(2)}M`;
//   } else if (num >= 1e3) {
//     return `$${(num / 1e3).toFixed(2)}K`;
//   } else {
//     return `$${num.toFixed(2)}`;
//   }
// };

// const columns = [
//   {
//     name: "Name",
//     selector: (row) => row.name,
//     sortable: true,
//     minWidth: "120px",
//     cell: (row) => (
//       <div className="flex items-center gap-2 pointer-events-none">
//         <div className="size-8">
//           <img src={cryptoIcons[row.name] || BTC} alt={row.name}
//             className="w-full h-full object-cover rounded-full pointer-events-none"
//           />
//         </div>
//         <span className="pointer-events-none">{row.name}</span>
//       </div>
//     ),
//   },
//   { name: "Price", selector: (row) => row.price, sortable: true, maxWidth: "120px" },
//   { name: "24h%", selector: (row) => row["24h_change"], sortable: true, maxWidth: "120px",
//     cell: (row) => (
//       <span style={{ color: row["24h_change"].startsWith("+") ? "#00EC42" : "#FF2E2E" }}
//         className="pointer-events-none"
//       >
//         {row["24h_change"]}
//       </span>
//     ),
//   },
//   { name: "4h%", selector: (row) => row["4h_change"], sortable: true, maxWidth: "120px",
//     cell: (row) => (
//       <span style={{ color: row["4h_change"].startsWith("+") ? "#00EC42" : "#FF2E2E" }}
//         className="pointer-events-none"
//       >
//         {row["4h_change"]}
//       </span>
//     ),
//   },
//   { name: "1h%", selector: (row) => row["1h_change"], sortable: true, maxWidth: "120px",
//     cell: (row) => (
//       <span style={{ color: row["1h_change"].startsWith("+") ? "#00EC42" : "#FF2E2E" }}
//         className="pointer-events-none"
//       >
//         {row["1h_change"]}
//       </span>
//     ),
//   },
//   { name: "Market Cap", selector: (row) => row.market_cap, cell: (row) => formatNumber(row.market_cap), sortable: true },
//   { name: "Volume (24h)", selector: (row) => row["24h_volume"], cell: (row) => formatNumber(row["24h_volume"]), sortable: true },
// ];

// const MarketsOverview = ({ onScrollToChart }) => {
//   const dispatch = useDispatch();
//   const cryptoData = useSelector((state) => state.crypto.cryptoData);
//   const isWsConnected = useSelector((state) => state.crypto.isWsConnected);

//   const handleRowClick = (symbol) => {
//     console.log("Row clicked, dispatching:", symbol);
//     dispatch(setSelectedSymbol(symbol));
//     const params = new URLSearchParams(window.location.search);
//     params.set("symbol", symbol);
//     window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
//     if (onScrollToChart) onScrollToChart();
//   };

//   useEffect(() => {
//     const cleanup = dispatch(setupWebSocket());
//     return () => {
//       if (typeof cleanup === "function") cleanup();
//     };
//   }, [dispatch]);

//   const customStyles = {
//     width: "full",
//     headRow: {
//       style: { backgroundColor: "#202F3B", color: "#fff", fontWeight: "bold", 
//       fontSize: "16px", borderBottom: "1px solid #313135" },
//     },
//     rows: {
//       style: { backgroundColor: "#202F3B", color: "#fff", borderBottom: "1px solid #313135",
//         "&:not(:last-of-type)": { borderBottom: "1px solid #313135" },
//         cursor: "pointer",
//       },
//     },
//     cells: {
//       style: { color: "#fff", backgroundColor: "#202F3B" },
//     },
//     highlightOnHoverStyle: { color: "#fff", backgroundColor: "#1A1F25", transition: "background-color 0.3s ease" },
//     striped: {
//       style: { color: "#fff", backgroundColor: "#202F3B" },
//     },
//     pagination: {
//       style: { backgroundColor: "#202F3B", color: "#fff", borderTop: "1px solid #313135" },
//       pageButtonsStyle: { backgroundColor: "transparent", color: "#fff", fill: "#fff",
//         "&:hover": { color: "030B15", backgroundColor: "#fff" },
//         "&:focus": { outline: "none" },
//       },
//     },
//   };

//   return (
//     <div className="">
//       <div className="p-6">
//         <h3 className="text-2xl font-medium ">Recent Activities</h3>
//       </div>
//       <div className="bg-white/5 w-full overflow-x-auto">
//         <div className="max-w-[22rem] md:max-w-full">
//           {isWsConnected && cryptoData.length > 0 ? (
//             <DataTable
//               columns={columns}
//               data={cryptoData}
//               pagination
//               highlightOnHover
//               striped
//               responsive
//               customStyles={customStyles}
//               onRowClicked={(row) => handleRowClick(row.name)}
//               pointerOnHover
//             />
//           ) : (
//             <div className="">   
//               <Skeleton  sx={{ bgcolor: 'grey.900', height: 60 }} />
//               <Skeleton  sx={{ bgcolor: 'grey.900', height: 60 }} animation="wave"/>
//               <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} />
//               <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} animation="wave"/>
//               <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }}/>
//               <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} animation="wave"/>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MarketsOverview;
import { useEffect } from "react";
import * as React from 'react';
import Skeleton from '@mui/material/Skeleton';
import DataTable from "react-data-table-component";
import { useDispatch } from "react-redux";
import { setSelectedSymbol } from "../../redux/slices/cryptoSlice";

import BTC from '../../assets/svgIcons/btc.svg';
import SOL from '../../assets/coinpng/SOL.png';
import TRUMP from '../../assets/coinpng/TRUMP.png';
import SHIB from '../../assets/coinpng/SHIB.png';
import DOGE from '../../assets/coinpng/DOGE.png';
import PEPE from '../../assets/coinpng/PEPE.png';
import TON from '../../assets/coinpng/TON.png';
import ETH from '../../assets/coinpng/ETH.png';
import XRP from '../../assets/coinpng/XRP.png';

const cryptoIcons = {
  BTC: BTC,
  SOL: SOL,
  TRUMP: TRUMP,
  SHIB: SHIB,
  DOGE: DOGE,
  PEPE: PEPE,
  TON: TON,
  ETH: ETH,
  XRP: XRP,
};

// Dummy data for cryptocurrencies
const dummyCryptoData = [
  { name: "BTC", price: 50000, "24h_change": "+2.5%", "4h_change": "-1.2%", "1h_change": "+0.8%", market_cap: 950000000000, "24h_volume": 25000000000 },
  { name: "ETH", price: 3500, "24h_change": "+1.8%", "4h_change": "+0.5%", "1h_change": "-0.3%", market_cap: 420000000000, "24h_volume": 15000000000 },
  { name: "SOL", price: 150, "24h_change": "-0.9%", "4h_change": "+2.1%", "1h_change": "+1.5%", market_cap: 70000000000, "24h_volume": 3000000000 },
  { name: "XRP", price: 0.75, "24h_change": "+3.2%", "4h_change": "-0.7%", "1h_change": "+0.1%", market_cap: 35000000000, "24h_volume": 2000000000 },
  { name: "DOGE", price: 0.12, "24h_change": "-2.3%", "4h_change": "+1.0%", "1h_change": "-0.5%", market_cap: 17000000000, "24h_volume": 1000000000 },
  { name: "SHIB", price: 0.000015, "24h_change": "+5.1%", "4h_change": "+2.8%", "1h_change": "+1.2%", market_cap: 9000000000, "24h_volume": 500000000 },
  { name: "PEPE", price: 0.000008, "24h_change": "-1.5%", "4h_change": "-0.4%", "1h_change": "+0.9%", market_cap: 3500000000, "24h_volume": 200000000 },
  { name: "TON", price: 6.5, "24h_change": "+0.7%", "4h_change": "+1.3%", "1h_change": "-0.2%", market_cap: 15000000000, "24h_volume": 800000000 },
  { name: "TRUMP", price: 10, "24h_change": "+4.0%", "4h_change": "-1.8%", "1h_change": "+2.0%", market_cap: 5000000000, "24h_volume": 300000000 },
];

const formatNumber = (num) => {
  if (num >= 1e9) {
    return `$${(num / 1e9).toFixed(2)}B`;
  } else if (num >= 1e6) {
    return `$${(num / 1e6).toFixed(2)}M`;
  } else if (num >= 1e3) {
    return `$${(num / 1e3).toFixed(2)}K`;
  } else {
    return `$${num.toFixed(2)}`;
  }
};

const columns = [
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
    minWidth: "120px",
    cell: (row) => (
      <div className="flex items-center gap-2 pointer-events-none">
        <div className="size-8">
          <img
            src={cryptoIcons[row.name] || BTC}
            alt={row.name}
            className="w-full h-full object-cover rounded-full pointer-events-none"
          />
        </div>
        <span className="pointer-events-none">{row.name}</span>
      </div>
    ),
  },
  { name: "Price", selector: (row) => row.price, sortable: true, maxWidth: "120px" },
  {
    name: "24h%",
    selector: (row) => row["24h_change"],
    sortable: true,
    maxWidth: "120px",
    cell: (row) => (
      <span
        style={{ color: row["24h_change"].startsWith("+") ? "#00EC42" : "#FF2E2E" }}
        className="pointer-events-none"
      >
        {row["24h_change"]}
      </span>
    ),
  },
  {
    name: "4h%",
    selector: (row) => row["4h_change"],
    sortable: true,
    maxWidth: "120px",
    cell: (row) => (
      <span
        style={{ color: row["4h_change"].startsWith("+") ? "#00EC42" : "#FF2E2E" }}
        className="pointer-events-none"
      >
        {row["4h_change"]}
      </span>
    ),
  },
  {
    name: "1h%",
    selector: (row) => row["1h_change"],
    sortable: true,
    maxWidth: "120px",
    cell: (row) => (
      <span
        style={{ color: row["1h_change"].startsWith("+") ? "#00EC42" : "#FF2E2E" }}
        className="pointer-events-none"
      >
        {row["1h_change"]}
      </span>
    ),
  },
  { name: "Market Cap", selector: (row) => row.market_cap, cell: (row) => formatNumber(row.market_cap), sortable: true },
  { name: "Volume (24h)", selector: (row) => row["24h_volume"], cell: (row) => formatNumber(row["24h_volume"]), sortable: true },
];

const MarketsOverview = ({ onScrollToChart }) => {
  const dispatch = useDispatch();

  const handleRowClick = (symbol) => {
    console.log("Row clicked, dispatching:", symbol);
    dispatch(setSelectedSymbol(symbol));
    const params = new URLSearchParams(window.location.search);
    params.set("symbol", symbol);
    window.history.replaceState({}, "", `${window.location.pathname}?${params.toString()}`);
    if (onScrollToChart) onScrollToChart();
  };

  // Removed WebSocket setup since we're using dummy data
  // useEffect(() => {
  //   const cleanup = dispatch(setupWebSocket());
  //   return () => {
  //     if (typeof cleanup === "function") cleanup();
  //   };
  // }, [dispatch]);

  const customStyles = {
    width: "full",
    headRow: {
      style: { backgroundColor: "#202F3B", color: "#fff", fontWeight: "bold", fontSize: "16px", borderBottom: "1px solid #313135" },
    },
    rows: {
      style: {
        backgroundColor: "#202F3B",
        color: "#fff",
        borderBottom: "1px solid #313135",
        "&:not(:last-of-type)": { borderBottom: "1px solid #313135" },
        cursor: "pointer",
      },
    },
    cells: {
      style: { color: "#fff", backgroundColor: "#202F3B" },
    },
    highlightOnHoverStyle: { color: "#fff", backgroundColor: "#1A1F25", transition: "background-color 0.3s ease" },
    striped: {
      style: { color: "#fff", backgroundColor: "#202F3B" },
    },
    pagination: {
      style: { backgroundColor: "#202F3B", color: "#fff", borderTop: "1px solid #313135" },
      pageButtonsStyle: {
        backgroundColor: "transparent",
        color: "#fff",
        fill: "#fff",
        "&:hover": { color: "030B15", backgroundColor: "#fff" },
        "&:focus": { outline: "none" },
      },
    },
  };

  return (
    <div className="">
      <div className="p-6">
        <h3 className="text-2xl font-medium">Recent Activities</h3>
      </div>
      <div className="bg-white/5 w-full overflow-x-auto">
        <div className="max-w-[22rem] md:max-w-full">
          {dummyCryptoData.length > 0 ? (
            <DataTable
              columns={columns}
              data={dummyCryptoData}
              pagination
              highlightOnHover
              striped
              responsive
              customStyles={customStyles}
              onRowClicked={(row) => handleRowClick(row.name)}
              pointerOnHover
            />
          ) : (
            <div className="">
              <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} />
              <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} animation="wave" />
              <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} />
              <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} animation="wave" />
              <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} />
              <Skeleton sx={{ bgcolor: 'grey.900', height: 60 }} animation="wave" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketsOverview;