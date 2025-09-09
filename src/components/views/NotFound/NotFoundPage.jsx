import { useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
const NotFoundPage = () => {
  const navigate = useNavigate();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen bg-gradient-to-br from-[#F9FAFB] to-[#EFF1F5] flex flex-col items-center justify-center p-4 text-[#2D336B] overflow-hidden"
    >
      {/* Floating background elements */}
      <motion.div
        variants={floatingVariants}
        animate="float"
        className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-[#2D336B] opacity-10"
      />
      <motion.div
        variants={floatingVariants}
        animate="float"
        transition={{ delay: 0.5 }}
        className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full bg-[#2D336B] opacity-10"
      />
      <motion.div
        variants={floatingVariants}
        animate="float"
        transition={{ delay: 1 }}
        className="absolute top-1/3 right-1/3 w-12 h-12 rounded-full bg-[#2D336B] opacity-10"
      />

      <div className="text-center max-w-md md:max-w-2xl relative z-10">
        {/* Error Code with pulse animation */}
        <motion.h1 
          variants={itemVariants}
          animate={{
            scale: [1, 1.05, 1],
            transition: {
              duration: 2,
              repeat: Infinity,
              repeatType: 'reverse'
            }
          }}
          className="text-9xl font-bold mb-4"
        >
          404
        </motion.h1>
        
        {/* Error Message */}
        <motion.h2 
          variants={itemVariants}
          className="text-3xl md:text-4xl font-semibold mb-6"
        >
          Page Not Found
        </motion.h2>
        
        {/* Description */}
        <motion.p 
          variants={itemVariants}
          className="text-lg mb-8 opacity-90"
        >
          Oops! The page you're looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </motion.p>
        
        {/* Action Button with hover and tap animations */}
        <motion.button
          variants={itemVariants}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 25px -5px rgba(45, 51, 107, 0.4)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="bg-[#2D336B] hover:bg-[#1A2160] hover:cursor-pointer text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 shadow-md"
        >
          Return Home
        </motion.button>
      </div>

      {/* Animated illustration */}
      <motion.div 
        variants={itemVariants}
        className="mt-12 relative"
      >
        <svg
          width="300"
          height="200"
          viewBox="0 0 500 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main box */}
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
            d="M100 150C100 89.726 149.726 40 210 40H290C350.274 40 400 89.726 400 150V150C400 210.274 350.274 260 290 260H210C149.726 260 100 210.274 100 150V150Z"
            fill="#EFF1F5"
            stroke="#2D336B"
            strokeWidth="2"
          />
          
          {/* Left circle */}
          <motion.circle 
            cx="150" 
            cy="150" 
            r="40" 
            fill="#2D336B" 
            fillOpacity="0.1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
          />
          
          {/* Right circle */}
          <motion.circle 
            cx="350" 
            cy="150" 
            r="40" 
            fill="#2D336B" 
            fillOpacity="0.1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: 'spring' }}
          />
          
          {/* Center element */}
          <motion.path
            d="M150 150C150 178.719 173.281 202 202 202C230.719 202 254 178.719 254 150C254 121.281 230.719 98 202 98C173.281 98 150 121.281 150 150Z"
            fill="#2D336B"
            fillOpacity="0.05"
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Bottom elements */}
          <motion.path
            d="M200 140H204V160H200V140ZM220 140H224V160H220V140ZM240 140H244V160H240V140Z"
            fill="#2D336B"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
};

export default NotFoundPage;