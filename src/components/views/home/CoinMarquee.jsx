import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import images from '../../../constraints/ImageConfig';

const CoinMarquee = () => {
  const [price, setPrice] = useState(null);
  const [percentageChange, setPercentageChange] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.binance.com/api/v3/ticker/24hr?symbol=BTCUSDT');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setPrice(parseFloat(data.lastPrice).toFixed(2)); // Rounded to 2 decimals
        setPercentageChange(parseFloat(data.priceChangePercent).toFixed(0)); // Rounded to 0 decimals
        setLoading(false);
      } catch (err) {
        setError('Error fetching data: ' + err.message);
        setLoading(false);
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const settings = {
    infinite: true,
    speed: 1000,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: 'linear',
    pauseOnHover: false,
    draggable: false,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const imageList = [
    { src: images.btc, name: 'BTC', price: price ? `$${price}` : '$0.00', percentage: percentageChange || '0' },
    { src: images.xrp, name: 'XRP', price: '$0.003', percentage: '-3' },
    { src: images.nem, name: 'NEM', price: '$0.003', percentage: '+8' },
    { src: images.iota, name: 'IOTA', price: '$0.010', percentage: '-3' },
    { src: images.mnr, name: 'MNR', price: '$0.003', percentage: '+8' },
    { src: images.byc, name: 'BYC', price: '$0.003', percentage: '-3' },
  ];

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="bg-[#B9C1D9]">
      <div className="w-[87%] md:w-[95%] mx-auto ">
        <Slider {...settings}>
          {imageList.map((item, index) => (
            <div key={index} className="p-2 flex items-center gap-4 w-full">
              <div className="flex items-center gap-4 w-full">
                <img src={item.src} alt={item.name} className="size-12 object-contain rounded-lg" />
                <div className="flex items-center gap-2 text-xl md:text-lg text-white font-bold">
                  <h3 className="">{item.name}</h3>
                  <strong className="">{item.price}</strong>
                  <p className={`flex items-center gap-1 ${item.percentage.includes('-') ? 'text-red-500' : 'text-green-500'}`}>
                    {item.percentage.includes('-') ? (
                      <span className="text-lg">▼</span> // Down triangle (Red)
                    ) : (
                      <span className="text-lg">▲</span> // Up triangle (Green)
                    )}
                    {item.percentage.replace(/[+-]/g, '')}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default CoinMarquee;