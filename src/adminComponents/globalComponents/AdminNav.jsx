import React, { useEffect } from "react";
import { Menu as HamburgerIcon } from "@mui/icons-material";
import SearchInput from './SearchInput';
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile } from "../../redux/slices/userSlice";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa";

const AdminNav = ({ sidebarOpen, setSidebarOpen }) => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.accessToken);
  const { data: userData, loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (token) {
      dispatch(fetchUserProfile(token));
    } else {
      toast.error("No token found. Please log in.");
    }
  }, [token, dispatch]);

  return (
    <div className="px-8 py- bg-[var(--background)]">
      <div className="flex justify-between items-center py-6 border-b-1 border-[var(--bdSecondary)]">
        <div className="text-lg flex items-center gap-6 font-semibold text-gray-700">
          {loading || !userData ? (
            <div className="text-white">Loading...</div>
          ) : (
            <div className="flex items-center gap-3 2xl:gap-6">
              <div className="size-10 2xl:size-20">
                {userData.profileImage ? (
                  <img src={userData.profileImage} alt="Profile" className="size-full object-cover rounded-full"/>
                ) : (
                  <FaUserCircle className="w-full h-full text-gray-400" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="text-sm 2xl:text-xl">Welcome</span>
                <h4 className="text-lg 2xl:text-2xl text-white font-medium m-0 p-0">
                  {userData.fullName}
                </h4>
              </div>
            </div>
          )}
        </div>

        <div className="hidden sm:flex">
          <SearchInput />
        </div>

        <div className="md:hidden text-2xl">
          <HamburgerIcon
            className="text-white cursor-pointer"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminNav;
