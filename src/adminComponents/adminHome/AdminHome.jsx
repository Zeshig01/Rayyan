import { useState, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import AdminNav from "../globalComponents/AdminNav";
import AdminSideBar from "../globalComponents/AdminSideBar";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";
import LogoutModal from "../globalComponents/LogoutModal";

const AdminHome = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentPath = location.pathname.replace("/admin/", "") || "dashboard";

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState({ name: currentPath, path: currentPath });
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    toast.success("Logged out successfully!", {
      position: "top-right",
      autoClose: 3000,
    });
    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 1000);
  };

  useEffect(() => {
    if (activeTab.path !== currentPath) {
      const tabName = currentPath.charAt(0).toUpperCase() + currentPath.slice(1);
      setActiveTab({ name: tabName, path: currentPath });
    }
  }, [currentPath, location.pathname]);

  return (
    <div className="flex flex-1 bg-[var(--background)] relative">
      <AdminSideBar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setShowLogoutModal={setShowLogoutModal} // ← pass setter
      />
      <div className="flex-1 bg-textSecondary min-h-screen flex flex-col">
        <AdminNav
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          activeTab={activeTab}
        />
        <Outlet />
      </div>

      {/* 🔥 FULLSCREEN LOGOUT MODAL */}
      {showLogoutModal && (
        <LogoutModal
          onCancel={() => setShowLogoutModal(false)}
          onConfirm={() => { setShowLogoutModal(false); handleLogout(); }}
        />
      )}
    </div>
  );
};

export default AdminHome;
