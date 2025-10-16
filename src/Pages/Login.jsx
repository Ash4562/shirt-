// src/Pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginImage from "/11.jpg";
import logoImage from "/Logo.png";
import {
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
} from "../Redux/api/authSlice";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [showReferralInput, setShowReferralInput] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const navigate = useNavigate();
  const [loginUser, { isLoading: isLoggingIn }] = useLoginUserMutation();
  const [verifyOtp, { isLoading: isVerifying }] = useVerifyLoginOtpMutation();
  const { login } = useCart();

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const startResendTimer = (seconds = 30) => {
    setResendTimer(seconds);
    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email.trim()) return setErrorMessage("Please enter your email");
    if (!isValidEmail(email)) return setErrorMessage("Invalid email format");

    try {
      await loginUser({ email: email.trim() }).unwrap();
      toast.success("OTP sent to your email"); // <-- fixed message
      setStep(2);
      setErrorMessage("");
      startResendTimer(30);
    } catch (err) {
      if (err?.data?.message === "User not found") {
        setErrorMessage("You need to register first.");
      } else {
        setErrorMessage(err?.data?.message || "Failed to send OTP");
      }
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp.trim()) return setErrorMessage("Please enter the OTP");

    if (
      showReferralInput &&
      referralCode.trim() &&
      referralCode !== "R74MHJ5U"
    ) {
      return setErrorMessage("Invalid referral code");
    }

    try {
      const res = await verifyOtp({
        email: email.trim(),
        otp: otp.trim(),
        referralCode: referralCode.trim() || undefined,
      }).unwrap();

      localStorage.setItem("token", res?.token || "");
      localStorage.setItem("userId", res?.Users);
      // sessionStorage.setItem("token", res?.token || "");
      // sessionStorage.setItem("userId", res?.Users);
      login(res?.Users);

      toast.success(res.message || "Login successful"); // <- toast here
      setErrorMessage("");
      navigate("/");
    } catch (err) {
      setErrorMessage(err?.data?.message || "Invalid OTP");
    }
  };

  return (
    <section className="min-h-screen flex justify-center items-center bg-white px-4 md:px-10">
      <div className="flex flex-col md:flex-row bg-white shadow-lg w-full max-w-5xl rounded-md overflow-hidden border border-gray-200">
        <div className="w-full md:w-1/2">
          <img
            src={loginImage}
            alt="Login"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center">
          <div className="w-32 md:w-36 mb-6">
            <img src={logoImage} alt="Logo" className="w-full h-auto" />
          </div>

          <div className="flex mb-8 p-2 bg-gray-100 rounded-md overflow-hidden w-64 md:w-96">
            <button className="w-1/2 py-2 text-white bg-black">Log In</button>
            <button
              className="w-1/2 py-2 text-gray-600 hover:bg-gray-200"
              onClick={() => navigate("/sign-up")}
            >
              Sign Up
            </button>
          </div>

          <h2 className="text-3xl font-semibold mb-6">
            {step === 1 ? "Log in" : "Verify OTP"}
          </h2>

          {errorMessage && (
            <p className="text-red-600 text-sm mb-2">{errorMessage}</p>
          )}

          <form
            onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp}
            className="space-y-4 w-full"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={step === 2}
            />

            {step === 2 && (
              <>
                <input
                  type="text"
                  placeholder="Enter your OTP"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />

                <div className="flex items-center justify-between mt-2 w-full">
                  {!showReferralInput && (
                    <p
                      onClick={() => setShowReferralInput(true)}
                      className="text-sm text-black cursor-pointer hover:underline"
                    >
                      Do you have a referral code?
                    </p>
                  )}

                  <button
                    type="button"
                    disabled={resendTimer > 0}
                    onClick={async () => {
                      try {
                        await loginUser({ email: email.trim() }).unwrap();
                        toast.success("OTP sent to your email");
                        startResendTimer(30);
                      } catch (err) {
                        toast.error(
                          err?.data?.message || "Failed to resend OTP"
                        );
                      }
                    }}
                    className={`text-sm hover:underline ${
                      resendTimer > 0
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-blue-600"
                    }`}
                  >
                    {resendTimer > 0
                      ? `Resend in ${resendTimer}s`
                      : "Resend OTP"}
                  </button>
                </div>

                {showReferralInput && (
                  <input
                    type="text"
                    placeholder="Enter your referral code"
                    className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                  />
                )}
              </>
            )}

            <button
              type="submit"
              disabled={isLoggingIn || isVerifying}
              className="w-full bg-black text-white py-2 rounded-full hover:bg-gray-800 transition"
            >
              {isLoggingIn || isVerifying
                ? "Processing..."
                : step === 1
                ? "Send OTP"
                : "Verify OTP"}
            </button>
          </form>

          <p className="text-sm text-gray-600 mt-4">
            Haven’t got an account?{" "}
            <span
              onClick={() => navigate("/sign-up")}
              className="text-black font-medium hover:underline cursor-pointer"
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
