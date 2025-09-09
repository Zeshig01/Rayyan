import React from "react";

const SymbolSelector = ({ selectedSymbol, onSymbolChange }) => {
  return (
    <select
      id="symbols"
      value={selectedSymbol}
      onChange={onSymbolChange}
      className="bg-gray-5 t text-sm md:text-lg 2xl:text-xl rounded-lg focus:ring-none focus:border-none block w-full p-2 dark:bg-gray-70 dark:border-gray-6 dark:placeholder-gray-40 dark:text-white dark:focus:ring-none dark:focus:border-blue-50"
    >
      <option value="BTC" className="bg-gray-900">BTC / USDT</option>
      <option value="ETH" className="bg-gray-900">ETH / USDT</option>
      <option value="SOL" className="bg-gray-900">SOL / USDT</option>
      <option value="TON" className="bg-gray-900">TON / USDT</option>
      <option value="XRP" className="bg-gray-900">XRP / USDT</option>
      <option value="SHIB" className="bg-gray-900">SHIB / USDT</option>
      <option value="DOGE" className="bg-gray-900">DOGE / USDT</option>
      <option value="PEPE" className="bg-gray-900">PEPE / USDT</option>
      <option value="TRUMP" className="bg-gray-900">TRUMP / USDT</option>
    </select>
  );
};

export default SymbolSelector;