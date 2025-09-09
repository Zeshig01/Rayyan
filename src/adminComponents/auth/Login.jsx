import { Link, useNavigate } from "react-router-dom";
import InputField from "../globalComponents/InputField";
import images from "../../constraints/ImageConfig";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";
import RememberMeToggle from "./RememberMeToggle";
import SuccessModal from "../globalComponents/SuccessModal";
import { endpoints } from "../../constraints/apiConfig";

const Login = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading,  isAuthenticated } = useSelector((state) => state.auth);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [isForgotMode, setIsForgotMode] = useState(false);
const [forgotStep, setForgotStep] = useState(1);
const [forgotEmail, setForgotEmail] = useState("");
const [otp, setOtp] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    dispatch(loginUser(formData))
    .unwrap()
    .then(() => {
      toast.success("Login successful!");

      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
        localStorage.setItem("email", formData.email);
        localStorage.setItem("password", formData.password);
      } else {
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("email");
        localStorage.removeItem("password");
      }

      setShowSuccessModal(true);
      setTimeout(() => {
        setShowSuccessModal(false);
        navigate("/admin/dashboard", { replace: true });
      }, 3000);
      
    })
    .catch((err) => {
      const errorMessage = err.error || "Login failed. Please try again.";
      toast.error(errorMessage);
    });
  
  };
  
  useEffect(() => {
    const remember = localStorage.getItem("rememberMe") === "true";
    if (remember) {
      setRememberMe(true);
      setFormData({
        email: localStorage.getItem("email") || "",
        password: localStorage.getItem("password") || "",
      });
    }
  }, []);
  

  return (
    <div className="flex bg-gradient-to-b from-[#00152F] to-[#020B16] text-white min-h-screen">
      <div className="w-full md:w-[45%] flex flex-col items-center py-4 md:py-8">
        <div className="pb-4 md:pb-6 max-w-80">
          <img src={images.logo} alt="" className="size-52 my-8 rounded-full object-cover "/>
        </div>
        <div className="w-[90%] sm:w-[75%] mx-auto 2xl:mt-20">
          <h1 className="text-xl md:text-2xl 2xl:text-3xl text-cente pb-4 font-semibold"> Nice to see you again</h1>
          {!isForgotMode ? (
            // 👉 Login Form
            <form onSubmit={handleSubmit} className="md:my-5 space-y-6 2xl:space-y-10">
              <InputField label="Email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
              <InputField label="Password" name="password" placeholder="Enter your password" type="password" value={formData.password} onChange={handleChange} />
    
              <div className="flex flex-col gap-4 sm:flex-row justify-between">
                <RememberMeToggle rememberMe={rememberMe} setRememberMe={setRememberMe} />
                <button type="button" onClick={() => setIsForgotMode(true)} className="text-[#4FD1C5] 2xl:text-xl">
                  Forgot Password?
                </button>
              </div>

              <button type="submit" disabled={loading} className="bg-[#4FD1C5] text-white 2xl:text-xl rounded py-3 2xl:py-4 w-full font-semibold">
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          ) : (
            // 👉 Forgot Password Section
            <div className="space-y-6 2xl:space-y-10 md:my-5">
              {forgotStep === 1 && (
                <>
                  <InputField label="Email" name="forgotEmail" placeholder="Enter your registered email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} />
                  <button
                    className="bg-[#4FD1C5] text-white rounded py-3 w-full font-semibold"
                    onClick={async () => {
                      try {
                        const res = await fetch(endpoints.sendVarifyCode, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email: forgotEmail }),
                        });
                        if (!res.ok) throw new Error("Failed to send code");
                        toast.success("Verification code sent to your email");
                        setForgotStep(2);
                      } catch (err) {
                      console.log("Failed to send code",err)
                      toast.error("Failed to send code");
                      }
                    }}
                  >
                    Send Code
                  </button>
                </>
              )}

              {forgotStep === 2 && (
                <>
                  <InputField label="OTP Code" name="otp" placeholder="_ _ _ _ _ _" value={otp} onChange={(e) => setOtp(e.target.value)} />
                  <button
                    className="bg-[#4FD1C5] text-white rounded py-3 w-full font-semibold"
                    onClick={async () => {
                      try {
                        const res = await fetch(endpoints.varifyOTP, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email: forgotEmail, otp }),
                      });
                      if (!res.ok) {
                        const errData = await res.json();
                        throw new Error(errData?.error || "Invalid OTP");
                      }
                        toast.success("OTP Verified");
                        setForgotStep(3);
                      } catch (err) {
                        toast.error(err.error);
                      }
                    }}
                  >
                    Verify Code
                  </button>
                  <div className="text-center">
                  <button
                    className=" text-[var(--primary)] underline "
                    onClick={async () => {
                      try {
                        const res = await fetch(endpoints.sendVarifyCode, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ email: forgotEmail }),
                        });
                        if (!res.ok) throw new Error("Failed to resend code");
                        toast.success("OTP resent to your email");
                      } catch (err) {
                      console.log("Failed to resend OTP", err)
                      toast.error("Failed to resend OTP");
                      }
                    }}
                  >
                    Resend OTP
                  </button>
                  </div>
                  
                </>
              )}

              {forgotStep === 3 && (
                <>
                  <InputField label="New Password" name="newPassword" placeholder="Enter new password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  <InputField label="Confirm Password" name="confirmPassword" placeholder="Confirm new password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  <button
                    className="bg-[#4FD1C5] text-white rounded py-3 w-full font-semibold"
                    onClick={async () => {
                      try {
                        const res = await fetch(endpoints.resetPassword, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            email: forgotEmail,
                            new_password: newPassword,
                            confirm_password: confirmPassword,
                          }),
                        });
                        if (!res.ok) throw new Error("Password reset failed");
                        toast.success("Password successfully reset!");
                        setIsForgotMode(false);
                        setForgotStep(1);
                        setOtp("");
                        setNewPassword("");
                        setConfirmPassword("");
                      } catch (err) {
                        console.log("Reset failed", err)
                        toast.error("Reset failed");
                      }
                    }}
                  >
                    Reset Password
                  </button>
                </>
              )}
              <button onClick={() => setIsForgotMode(false)} className="text-gray-400 text-sm mt-4 underline">
                Back to Login
              </button>
            </div>
          )}

          <div className="text-end text-white mt-6">
            <p className="text-gray-400 2xl:text-xl">
              Don't have an account? <Link to="/register" className="text-[#4FD1C5]"> Sign up </Link>
            </p>
          </div>
        </div>
      </div>
      <div className="w-[55%] min-h-screen bg-cover bg-center hidden md:flex" style={{ backgroundImage: `url(${images.auth})` }}></div>
      {showSuccessModal && (
        <>
        {console.log("Showing success modal")}
        <SuccessModal message="Your have successfully login!" onClose={() => setShowSuccessModal(false)}/>
        </>
      )}

    </div>
  );
};

export default Login;