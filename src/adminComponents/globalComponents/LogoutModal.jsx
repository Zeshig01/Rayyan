import React from "react";
import ButtonGradient from "../../components/globalComponents/ButtonGradient";
import icon from '../../assets/auth/logout.svg'

const LogoutModal = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black/60 bg-opacity-50 flex items-center justify-center z-[999]">
      <div className="text-white text-center px-8 py-10 2xl:py-12 2xl:p-12  bg-[var(--webBackground)] rounded-xl w-[90%] max-w-sm 2xl:max-w-lg shadow-xl">
        <div className="w-[90%] mx-auto space-y-4 2xl:space-y-8 " >
          <img src={icon} alt="" className="size-32 mx-auto"/>
          <h2 className="text-2xl 2xl:text-4xl font-semibold ">Logout</h2>
          <p className="mb-6 2xl:text-xl">Are you sure you want to logout?</p>
        
          <ButtonGradient text="Logout" onClick={onConfirm} className="w-full"/>
          <button
            className="w-full px-4 py-2 2xl:py-3 2xl:px-8 2xl:text-xl hover:border rounded-md transition"
            onClick={onCancel}
          >
            Cancel
          </button>
          </div>
      </div>
    </div>
  );
};

export default LogoutModal;
