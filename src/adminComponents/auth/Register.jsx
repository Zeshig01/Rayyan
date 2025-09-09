// import { Link, useNavigate } from "react-router-dom";
// import InputField from "../globalComponents/InputField";
// import images from "../../constraints/ImageConfig";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { registerUser } from "../../redux/slices/authSlice";
// import { toast } from "react-toastify";

// const Register = () => {
  
//   const [formData, setFormData] = useState({
//     username: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     is_superuser: false,
//     is_active_subscription: false,
//   });

//   const dispatch = useDispatch();
//   const { loading, error } = useSelector((state) => state.auth);
//   const navigate = useNavigate()

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value, });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(formData.email)) {
//       toast.error("Please enter a valid email address");
//       return;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       toast.error("Passwords do not match");
//       return;
//     }

//     dispatch(registerUser(formData))
//       .unwrap() // Allows handling the resolved/rejected promise
//       .then(() => {
//         toast.success("Registration successful!");
//         navigate("/login")
//       })
//       .catch((err) => {
//         const errorMessage = err.error || "Registration failed. Please try again.";
//         toast.error(errorMessage);
//       });
//     };

//   return (
//     <div className="flex bg-gradient-to-b from-[#00152F] to-[#020B16] text-white ">
//       <div className="w-full md:w-[45%] flex flex-col items-center py-6 md:py-6">
//         <div className="w-80 pb-4 md:pb-6">
//           <img src={images.logo} alt="" />
//         </div>
//         <div className="w-[90%] sm:w-[75%] mx-auto 2xl:mt-20">
//           <h1 className="text-xl md:text-2xl 2xl:text-3xl  pb-1 font-semibold">Welcome to Prediction Web</h1>
//           <form onSubmit={handleSubmit} className="my-5 space-y-6 2xl:space-y-10 ">
//             <InputField label="Username" name="username" placeholder="Enter your username" value={formData.username} onChange={handleChange} />
//             <InputField label="Email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
//             <InputField label="Password" name="password" placeholder="Enter your password" type="password" value={formData.password} onChange={handleChange} />
//             <InputField label="Confirm Password" name="confirmPassword" placeholder="Confirm Password" type="password" value={formData.confirmPassword} onChange={handleChange} />
//             <button type="submit" className="bg-[#4FD1C5] text-white 2xl:text-xl rounded py-3 2xl:py-4 w-full font-semibold" disabled={loading}>
//               {loading ? "Signing up..." : "Sign up"}
//             </button>
//             {/* Render error message if it exists */}
//             {error && <p className="text-red-500 text-center">{typeof error === "string" ? error : error.error}</p>}
//           </form>
//           <div className="text-end text-white mt-5">
//             <p className="text-gray-400 2xl:text-xl">
//               Already have an account? <Link to="/login" className="text-[#4FD1C5]"> Sign in</Link>
//             </p>
//             {/* <div className="flex items-center my-5">
//               <div className="flex-1 h-px bg-gray-600"></div>
//               <span className="px-3 text-gray-400">OR</span>
//               <div className="flex-1 h-px bg-gray-600"></div>
//             </div> */}
//             {/* <button className="flex gap-3 items-center justify-center w-full mx-auto py-3 px-4 border border-gray-600 rounded-md bg-white text-black hover:bg-gray-200 transition">
//               <img width={20} src={images.googlelogo} alt="" />
//               Sign up with Google
//             </button> */}
//           </div>
//         </div>
//       </div>
//       <div className="w-[55%] min-h-screen bg-cover bg-center hidden md:flex"
//         style={{ backgroundImage: `url(${images.auth})` }}
//       ></div>
//     </div>
//   );
// };

// export default Register;

import { Link, useNavigate } from "react-router-dom";
import InputField from "../globalComponents/InputField";
import images from "../../constraints/ImageConfig";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // Dispatch register action (only send username, email, password)
    dispatch(registerUser({
      username: formData.username,
      email: formData.email,
      password: formData.password,
    }))
      .unwrap()
      .then(() => {
        toast.success("Registration successful!");
        navigate("/login");
      })
      .catch((err) => {
        const errorMessage = err.error || err.message || "Registration failed. Please try again.";
        toast.error(errorMessage);
      });
  };

  return (
    <div className="flex bg-gradient-to-b from-[#00152F] to-[#020B16] text-white ">
      <div className="w-full md:w-[45%] flex flex-col items-center py-6 md:py-6">
        <div className="w-80 rounded-full pb-4 md:pb-6">
          <img src={images.logo} alt="Logo" className="size-52 my-8 rounded-full object-cover " />
        </div>
        <div className="w-[90%] sm:w-[75%] mx-auto 2xl:mt-20">
          <h1 className="text-xl md:text-2xl 2xl:text-3xl pb-1 font-semibold">Welcome to Prediction Web</h1>
          <form onSubmit={handleSubmit} className="my-5 space-y-6 2xl:space-y-10">
            <InputField
              label="Username"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
            />
            <InputField
              label="Email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <button
              type="submit"
              className="bg-[#4FD1C5] text-white 2xl:text-xl rounded py-3 2xl:py-4 w-full font-semibold"
              disabled={loading}
            >
              {loading ? "Signing up..." : "Sign up"}
            </button>
            {error && <p className="text-red-500 text-center">{typeof error === "string" ? error : error.error}</p>}
          </form>
          <div className="text-end text-white mt-5">
            <p className="text-gray-400 2xl:text-xl">
              Already have an account? <Link to="/login" className="text-[#4FD1C5]">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
      <div
        className="w-[55%] min-h-screen bg-cover bg-center hidden md:flex"
        style={{ backgroundImage: `url(${images.auth})` }}
      ></div>
    </div>
  );
};

export default Register;
