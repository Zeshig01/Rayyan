import { FaSearch } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchInput = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  // Mock coin data - replace with your actual coin list or API call
  const allCoins = [
    { symbol: "BTC", name: "Bitcoin" },
    { symbol: "ETH", name: "Ethereum" },
    { symbol: "SOL", name: "Solana" },
    { symbol: "TRUMP", name: "Trump" },
    { symbol: "SHIB", name: "Shiba Inu" },
    { symbol: "DOGE", name: "Dogecoin" },
    { symbol: "PEPE", name: "Pepe" },
    { symbol: "TON", name: "Toncoin" },
    { symbol: "XRP", name: "XRP" },
  ];

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (term.length > 0) {
      const results = allCoins.filter(coin => 
        coin.symbol.toLowerCase().includes(term.toLowerCase()) || 
        coin.name.toLowerCase().includes(term.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleCoinSelect = (coinSymbol) => {
    navigate(`market?symbol=${coinSymbol}`);
    setSearchTerm("");
    setSearchResults([]);
  };

  return (
    <div className="relative w-full max-w-60 2xl:min-w-xl 2xl:max-w-2xl  text-white">
      <input
        type="text"
        placeholder="Search Coins...."
        value={searchTerm}
        onChange={handleSearch}
        className="w-full placeholder-white bg-[var(--bdSecondary)] pl-10 2xl:pl-14 pr-4 py-1 2xl:py-3 border border-gray-400 rounded-lg focus:outline-none focus:ring-none"
      />
      <FaSearch className="absolute left-3 2xl:left-5 top-1/2 transform -translate-y-1/2" />
      
      {searchResults.length > 0 && (
        <div className="absolute z-10 mt-1 w-full bg-[var(--bdSecondary)] rounded-lg shadow-lg max-h-60 overflow-auto">
          {searchResults.map((coin) => (
            <div 
              key={coin.symbol}
              className="px-4 py-2 hover:bg-[var(--primary)] cursor-pointer flex items-center gap-2"
              onClick={() => handleCoinSelect(coin.symbol)}
            >
              <span className="font-medium">{coin.symbol}</span>
              <span className="text-sm text-gray-400">{coin.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchInput;