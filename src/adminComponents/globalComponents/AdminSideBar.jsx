import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaRegUserCircle } from "react-icons/fa";
import { MdDashboard, MdAreaChart, MdOutlineHexagon, MdImageSearch,} from "react-icons/md";
import { IoIosLogOut } from "react-icons/io";
import logo from "../../assets/logo/tradeToday.svg";
import "react-toastify/dist/ReactToastify.css";

const AdminSideBar = ({ sidebarOpen, setSidebarOpen, activeTab, setActiveTab, setShowLogoutModal }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [sidebarOpen]);

  const tabs = [
    { label: "Dashboard", icon: <MdDashboard />, path: "dashboard" },
    { label: "Market", icon: <MdAreaChart />, path: "market" },
    { label: "Predicted", icon: <MdImageSearch />, path: "predicted" },
    { label: "Subscription", icon: <MdOutlineHexagon />, path: "subscription" },
    { label: "Profile", icon: <FaRegUserCircle />, path: "profile" },
    { label: "Logout", icon: <IoIosLogOut />, path: "logout" },
  ];

  const currentPath = location.pathname.replace("/admin/", "") || "dashboard";

  useEffect(() => {
    const foundTab = tabs.find((tab) => tab.path === currentPath);
    if (foundTab && activeTab.path !== foundTab.path) {
      setActiveTab({ name: foundTab.label, path: foundTab.path });
    }
  }, [location.pathname, currentPath, setActiveTab]);

  const handleTabClick = (tab) => {
    if (tab.label === "Logout") {
      setShowLogoutModal(true); // trigger modal from parent
      return;
    }
    setActiveTab({ name: tab.label, path: tab.path });
    setSidebarOpen(false);
    navigate(`/admin/${tab.path}`, { replace: true });
  };
  

  return (
    <div
      className={`w-60 2xl:w-80 bg-[var(--bdSecondary)] rounded-r-2xl p-6 text-white flex flex-col justify-between absolute md:top-0 left-0 min-h-screen transition-all duration-300 z-30 
        ${sidebarOpen ? "translate-x-0 top-0" : "-translate-x-full"} md:translate-x-0 md:relative md:h-auto`}
    >
      <div>
        <div className="text-center">
          <img src={logo} alt="" />
        </div>
        <ul className="pt-3 space-y-2 2xl:space-y-4 mt-3">
          {tabs.map(({ label, icon, path }) => (
            <li
              key={label}
              onClick={() => handleTabClick({ label, path })}
              className={`flex items-center pl-8 space-x-2 px-6 hover:bg-[var(--primary)] rounded-md py-3 2xl:py-4 cursor-pointer 
                ${activeTab.path === path ? "text-[var(--bdSecondary)] bg-[var(--primary)] font-semibold rounded-md" : ""}`}
            >
              <span className="text-xl 2xl:text-2xl">{icon}</span>
              <span className=" 2xl:text-2xl">{label}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
};

export default AdminSideBar;