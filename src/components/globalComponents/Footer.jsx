import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import images from "../../constraints/ImageConfig";
import { FaFacebookF, FaEnvelope } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6"; 
import { FaInstagram } from 'react-icons/fa'; // ✅ Font Awesome 5


const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" }, },
};

const Footer = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const sectionId = location.hash.replace("#", "");
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const buttons = [
    { label: "Home", sectionId: "home" },
    { label: "About", sectionId: "about" },
    { label: "Pricing", sectionId: "pricing" },
    { label: "FAQ's", sectionId: "faqs" },
    { label: "Contact Us", sectionId: "contact" },
  ];

  const socialLinks = [
    { IconComp: FaFacebookF, url: "https://www.facebook.com/profile.php?id=61575667888046" },
    { IconComp: FaLinkedinIn, url: "https://www.linkedin.com/company/PredictionWebio/" },
    { IconComp: FaInstagram, url: "https://www.instagram.com/trade_todayio?igsh=MWZ2MnF1bjBkMHJkOA==" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", path: "/PrivacyPolicy" },
    { label: "Terms & Conditions", path: "/TermsandConditions" },
    { label: "Cookies Policy", path: "/cookiespolicy" },
  ];

  return (
    <div className="bg-[var(--bgfooter)] py-16 px-5 ">
      <Motion.div
        className="flex flex-col md:flex-row gap-10 text-white w-full md:w-[80%] max-w-[1440px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Logo & Socials */}
        <Motion.div className="md:w-1/3 flex flex-col items-start" variants={itemVariants}>
          <div className="w-48 2xl:w-72 mb-6">
            <Motion.img
              src={images.logo}
              alt="Prediction Web Logo"
              className="w-full h-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <Motion.p className="text-lg 2xl:text-xl text-[#CFCFCF] mb-6 font-normal leading-relaxed" variants={itemVariants}>
            Follow us on social media for the latest market updates, expert trading tips, and AI-driven insights:
          </Motion.p>
        
          <Motion.div className="flex gap-4" variants={containerVariants}>
          {socialLinks.map((item, index) => (
            <Motion.div
              key={index}
              className="bg-white rounded-full p-3 flex items-center justify-center hover:bg-gray-100 transition"
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
            >
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {React.createElement(item.IconComp, { color: "#60CACB", size: 24 })}
              </a>
            </Motion.div>
          ))}

          </Motion.div>
        </Motion.div>

        {/* Navigation Links */}
        <Motion.div className="md:w-1/3 flex flex-col sm:flex-row gap-20 " variants={itemVariants}>
          <Motion.div className="flex-1 md:pl-30" variants={itemVariants}>
            <h3 className="text-xl 2xl:text-2xl font-semibold mb-4">Legal</h3>
            <ul className="space-y-3 2xl:text-xl font-medium">
              {legalLinks.map(({ label, path }) => (
                <Motion.li key={label} variants={itemVariants} whileHover={{ x: 5 }}>
                  <Link to={path} className="hover:underline">
                    {label}
                  </Link>
                </Motion.li>
              ))}
            </ul>
          </Motion.div>
        </Motion.div>

        {/* Pages Links */}
        <Motion.div className="md:w-1/3  md:pl-30" variants={itemVariants}>
          <h3 className="text-xl 2xl:text-2xl font-semibold mb-4">Pages</h3>
          <div className="flex flex-col items-start gap-3">
            {buttons.map((item, index) => (
              <Motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 5 }}
              >
                <Link
                  to={`/#${item.sectionId}`}
                  className={`cursor-pointer hover:underline 2xl:text-xl ${
                    location.hash === `#${item.sectionId}` ? "text-primary" : "hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              </Motion.div>
            ))}
          </div>
        </Motion.div>

        {/* Contact Info */}
        <Motion.div className="md:w-1/3 md:mr-10" variants={itemVariants}>
          <h3 className="text-xl 2xl:text-2xl font-semibold mb-4">Contact</h3>
          <Motion.div className="space-y-4 text-sm font-medium" variants={containerVariants}>
            <Motion.div className="flex items-center space-x-3" variants={itemVariants}>
              <FaEnvelope className="text-teal-400 " size={16} />
              <a href="mailto:help@PredictionWeb.io" className="text-sm md:text-base hover:underline">help@PredictionWeb.io</a>
            </Motion.div>
          </Motion.div>
        </Motion.div>
      </Motion.div>
    </div>
  );
};
  export default Footer;


