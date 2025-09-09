import Navbar from '../../globalComponents/Navbar'
import HeroSection from './HeroSection';
import FinancialMarket from './FinancialMarket';
import ComparisonSection from './ComparisonSection';
import Pricing from './Pricing';
import CryptoProduction from './CryptoProduction';
import Testimonials from './Testimonials';
import UserSign from './UserSign';
import Coins from './Coins';
import FAQs from './FAQs';
import Newsletter from './Newsletter';
import ContactSection from './ContactSection';
import Footer from '../../globalComponents/Footer';

const LandingPage = () => {
  return (
    <div className=' text-white'>
      <div className="sticky top-0 z-50">
        <Navbar/>
      </div>
      <HeroSection/>
      <div className="bg-[var(--webBackground)]">
        <FinancialMarket/>
        <ComparisonSection/>
        <Pricing/>
        <CryptoProduction/>
        <Testimonials/>
        <UserSign/>
        <Coins/>
        <FAQs/>
        <Newsletter/>
        <ContactSection/>
        <Footer/>
      </div>
    </div>
  )
}

export default LandingPage