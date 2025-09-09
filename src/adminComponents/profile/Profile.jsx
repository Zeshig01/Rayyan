import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile } from "../../redux/slices/userSlice";
import { toast } from "react-toastify";
import { FaEdit } from "react-icons/fa";
import InputField from "../globalComponents/InputField";
import SelectedInputField from "../globalComponents/SelectedInputField";
import DateInput from "../globalComponents/DateInput";
import ButtonPrimary from "../globalComponents/ButtonPrimary";
import UserSubcription from "./UserSubcription";
import EditUserProfile from "./EditUserProfile";

const Profile = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.accessToken);
  const { data, loading } = useSelector((state) => state.user);
  const [localUserData, setLocalUserData] = useState(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);

useEffect(() => {
  if (data) {
    setLocalUserData(data);
  }
}, [data]);
  
  useEffect(() => {
    if (token) {
      dispatch(fetchUserProfile(token));
    } else {
      toast.error("No token found. Please log in.");
    }
  }, [token, dispatch]);

  if (loading || !localUserData ) {
    return <div className="text-white">Loading...</div>;
  }

  return (
    <div className="flex justify-center min-h-screen mt-10">
      <div className="w-full max-w-[95%] shadow-lg p-2 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="md:col-span-3 space-y-2 2xl:space-y-4 bg-[var(--bdSecondary)] p-3 md:p-6 2xl:p-12 rounded-lg">
            <div className="flex items-center space-x-4 2xl:space-x-8">
              <img src={localUserData .profileImage} alt="Profile" className="size-16 2xl:size-24  rounded-full object-cover" />
              <div>
                <h1 className="text-lg 2xl:text-2xl font-semibold">{localUserData .fullName}</h1>
                <p className="text-sm 2xl:text-xl text-gray-400">{localUserData .email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 2xl:gap-10">
              <InputField label="Full Name" name="fullName" value={localUserData .fullName} />
              <InputField label="User Name" name="userName" value={localUserData .username} />
              <DateInput label="Date of Birth" name="dob" value={localUserData .dob} />
              <SelectedInputField
                label="Gender"
                name="gender"
                value={localUserData .gender}
                options={[
                  { value: "Male", label: "🚹 Male" },
                  { value: "Female", label: "🚺 Female" },
                  { value: "Other", label: "⚧ Other" },
                ]}
              />
            </div>

            <div className="rounded-lg mb-4">
              <label className="text-white 2xl:text-xl block">Bio</label>
              <textarea
                readOnly
                className="bg-white text-black 2xl:text-xl w-full p-2.5 2xl:p-4 rounded-lg mt-1 h-32"
                value={localUserData .bio}
              />
            </div>

            <ButtonPrimary text="Edit" icon={FaEdit} onClick={() => setIsModalOpen(true)} className="2xl:mt-12"/>
          </div>

          <div className="md:col-span-2 h-full">
            <UserSubcription />
          </div>
        </div>
      </div>

      {isModalOpen && (
        <EditUserProfile
          userData={localUserData}
          setUserData={setLocalUserData }
          closeModal={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Profile;
