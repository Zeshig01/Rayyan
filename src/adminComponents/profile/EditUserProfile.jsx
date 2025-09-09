import React, { useState } from "react";
import InputField from "../globalComponents/InputField";
import SelectedInputField from "../globalComponents/SelectedInputField";
import DateInput from "../globalComponents/DateInput";
import ButtonPrimary from "../globalComponents/ButtonPrimary";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { editUserProfile } from "../../redux/slices/userSlice";

const EditUserProfile = ({ userData, setUserData, closeModal }) => {
  const [formData, setFormData] = useState({ ...userData });
  const token = useSelector((state) => state.auth.accessToken);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const result = await dispatch(editUserProfile({ formData, token }));

      if (editUserProfile.fulfilled.match(result)) {
        toast.success("Profile updated successfully!");
        setUserData((prev) => ({ ...prev, ...result.payload }));
        closeModal();
      } else {
        toast.error("Error updating profile: " + result.payload);
      }
    } catch (error) {
      console.log(error)
      toast.error("Unexpected error occurred.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 bg-opacity-50 flex justify-center items-center p-4">
      <div className="bg-[var(--bdSecondary)] p-6 2xl:p-10 rounded-lg w-full max-w-lg 2xl:max-w-4xl">
        <h2 className="text-white text-xl 2xl:text-2xl font-semibold mb-4">Edit Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
          <InputField label="User Name" name="username" value={formData.username} onChange={handleChange} />
          <DateInput label="Date of Birth" name="dob" value={formData.dob} onChange={handleChange} />
          <SelectedInputField
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            options={[
              { value: "Male", label: "🚹 Male" },
              { value: "Female", label: "🚺 Female" },
              { value: "Other", label: "⚧ Other" },
            ]}
          />
        </div>

        <label className="block text-white 2xl:text-xl mt-4">Bio</label>
        <textarea
          className="bg-white border 2xl:text-xl p-2.5 2xl:p-4 w-full rounded-lg"
          name="bio"
          value={formData.bio}
          onChange={handleChange}
        />

        <div className="mt-4">
          <label className="block text-white 2xl:text-xl">Profile Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFormData({ ...formData, profileImage: e.target.files[0] })}
            className="bg-white 2xl:text-xl border  p-2 2xl:p-4 w-full rounded-lg"
          />
        </div>

        <div className="flex justify-end mt-4 gap-4">
          <ButtonPrimary text="Save" onClick={handleSave} />
          <button className="px-4 py-2 rounded-md text-white border" onClick={closeModal}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditUserProfile;
