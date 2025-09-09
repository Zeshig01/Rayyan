import React from 'react';
import { motion as Motion } from "framer-motion";
import images from '../../../constraints/ImageConfig';
import { useNavigate } from 'react-router-dom';
import ButtonGradient from '../../globalComponents/ButtonGradient';

const CryptoProduction = () => {
  const navigate = useNavigate();

  return (
    <div 
      className="text-white rounded-2xl py-8 w-full max-w-[1440px] mx-auto md:w-[90%]"  
      style={{
        backgroundImage: `url(${images.bgCrypto})`,   
        backgroundRepeat: 'no-repeat', 
        backgroundSize: 'cover', 
        backgroundPosition: 'center'
      }}
    >
      <div className="flex flex-col md:flex-row w-[90%] mx-auto items-center">
      
        {/* Left Section (Text) */}
        <Motion.div
          className="text-white p-6 md:p-10 rounded-lg w-full md:w-[70%] space-y-4 flex-1 md:mr-28"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
        >
          <p className="text-xl font-semibold tracking-wide">Crypto Prediction</p>
          
          <Motion.h2
            className="text-3xl md:text-4xl font-bold leading-tight"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.3, duration: 0.8, ease: 'easeInOut' }}
          >
            Low fees and deep liquidity
          </Motion.h2>
          
          <Motion.p
            className="text-xl leading-relaxed pb-7 text-gray-200"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeInOut' }}
          >
            At Today Trads, we ensure that you maximize your profits by offering low trading fees and deep market liquidity. Our platform is designed to provide traders with the best possible trading conditions, ensuring seamless transactions with minimal costs.
          </Motion.p>
          <ButtonGradient onClick={() => navigate('/login')} text="Sign In" className="mx-start" />
           </Motion.div>
          <Motion.div
          className="md:flex md:w-[30%] hidden"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.6, duration: 1, ease: 'easeInOut' }}
        >
          <div className='md:w-[90%]'>
            <img src={images.crypto} alt="Bitcoin Globe" />
          </div>
        </Motion.div>
      </div>
    </div>
  );
}

export default CryptoProduction;
