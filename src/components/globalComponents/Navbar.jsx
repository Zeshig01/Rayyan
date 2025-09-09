import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import ButtonGradient from "./ButtonGradient";
import logo from "../../assets/logo/logo.jpg";
import { FaRocket } from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
  const handleNavigation = (sectionId) => {
    window.history.pushState(null, null, `#${sectionId}`);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  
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
    { label: "Contact", sectionId: "contact" },

  ];

  return (
    <>
      <div className="hidden md:flex justify-center bg-white/0 backdrop-blur-md border-b border-white/30 shadow-lg">
        <div className="flex w-[80%] max-w-[1440px] mx-auto text-white justify-between items-center py-5 2xl:py-8 rounded-2xl">
          <img src={logo} alt="Logo" className=" 2xl:w-72 size-20 rounded-full" />
          <div className="pl-32 2xl:pl-52">
            {buttons.map((item, index) => (
              <button
                key={index}
                className={`cursor-pointer text-lg 2xl:text-2xl font-medium p-4 rounded ${
                  location.hash === `#${item.sectionId}` ? "text-primary" : "hover:text-primary"
                }`}
                onClick={() => handleNavigation(item.sectionId)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex gap-6">
            <Link to="/register">
              <ButtonGradient text="Join Now" />
            </Link>
            <Link to="/login">
              <ButtonGradient text="Free 3 days trial" icon={<FaRocket />} variant="secondary" />
            </Link>
          </div>
        </div>
      </div>
      <div className="flex md:hidden justify-between items-center w-full bg-[var(--webBackground)]  py-3 shadow-md z-40">
        <button onClick={toggleSidebar} className="text-white">
          <svg className="size-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <img src={logo} alt="Logo" className="h-12" />
      </div>
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        buttons={buttons}
        navigate={handleNavigation}
      />
    </>
  );
};

export default Navbar;