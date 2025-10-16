import React, { useState, useEffect } from "react";
import signImage from "/10.jpg";
import logoImage from "/Logo.png"; 
import { useRegisterUserMutation, useVerifyOtpMutation } from "../Redux/api/authSlice";
import toast from "react-hot-toast";
import { useNavigate, useLocation } from "react-router-dom";

const SignUp = () => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [referralCode, setReferralCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [registerUser, { isLoading: isRegistering }] = useRegisterUserMutation();
  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const ref = params.get("ref");
    if (ref) setReferralCode(ref);
  }, [location.search]);

  const validateStepOne = () => {
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedContact || !trimmedEmail) {
      setErrorMessage("All fields are required");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage("Invalid email format");
      return false;
    }

    const contactRegex = /^[0-9]{10}$/;
    if (!contactRegex.test(trimmedContact)) {
      setErrorMessage("Contact must be a 10-digit number");
      return false;
    }

    setErrorMessage("");
    return true;
  };

  const validateOtp = () => {
    const trimmedOtp = otp.trim();
    if (!trimmedOtp) {
      setErrorMessage("OTP is required");
      return false;
    }

    if (trimmedOtp.length < 4) {
      setErrorMessage("OTP must be at least 4 digits");
      return false;
    }

    setErrorMessage("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step === 1) {
      if (!validateStepOne()) return;

      try {
        const res = await registerUser({
          name: name.trim(),
          email: email.trim(),
          contact: contact.trim(),
          referralCode: referralCode || undefined,
        }).unwrap();

        toast.success(res?.message || "OTP sent to your email");
        setStep(2);
        setErrorMessage("");
      } catch (err) {
        const msg = err?.data?.message || "Registration failed";
        setErrorMessage(msg);
      }
    } else if (step === 2) {
      if (!validateOtp()) return;

      try {
        const res = await verifyOtp({
          email: email.trim(),
          otp: otp.trim(),
        }).unwrap();

        toast.success("OTP verified successfully!");
        navigate("/login");
      } catch (err) {
        setErrorMessage(err?.data?.message || "OTP verification failed");
      }
    }
  };

  return (
<section className="flex justify-center items-center bg-white px-4 md:px-10 min-h-screen">
  <div className="flex flex-col md:flex-row bg-white shadow-lg w-full max-w-5xl rounded-md overflow-hidden border border-gray-200">
    {/* Left Image */}
    <div className="w-full md:w-1/2 flex-shrink-0 max-h-64 md:max-h-full">
      <img
        src={signImage}
        alt="Sign Up"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Right Form */}
    <div className="w-full md:w-1/2 p-4 md:p-6 flex flex-col justify-center items-center">
      {/* Logo */}
      <div className="w-24 md:w-32 mb-4 md:mb-6 flex-shrink-0">
        <img src={logoImage} alt="Logo" className="w-full h-auto" />
      </div>

      {/* Tabs */}
      <div className="flex mb-4 md:mb-6 p-2 bg-gray-100 rounded-md overflow-hidden w-56 md:w-80">
        <button
          className="w-1/2 py-2 text-black hover:bg-gray-200"
          onClick={() => navigate("/login")}
        >
          Log In
        </button>
        <button className="w-1/2 py-2 text-white bg-black hover:bg-gray-800">
          Sign Up
        </button>
      </div>

      {/* Error message */}
      {errorMessage && <p className="text-red-600 text-sm mb-2">{errorMessage}</p>}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3 w-full">
     {step === 1 && (
  <>
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter your name"
      required
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
    />

    {/* Contact number field with validation */}
    <input
      type="tel"
      value={contact}
      onChange={(e) => setContact(e.target.value)}
      placeholder="Enter your contact (10 digits)"
      required
      pattern="[0-9]{10}"
      maxLength={10}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
    />

    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter your email"
      required
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
    />

    <input
      type="text"
      value={referralCode}
      onChange={(e) => setReferralCode(e.target.value)}
      placeholder="Referral Code (optional)"
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black bg-gray-100"
      readOnly={!!location.search}
    />
  </>
)}


        {step === 2 && (
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
        )}

        <button
          type="submit"
          disabled={isRegistering || isVerifying}
          className="w-full bg-black text-white py-2 rounded-full hover:bg-gray-800 transition"
        >
          {isRegistering || isVerifying
            ? "Processing..."
            : step === 1
            ? "Send OTP"
            : "Verify OTP"}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-3">
        Already got an account?{" "}
        <a href="/#/sign-up" className="text-black font-medium hover:underline">
          Sign in
        </a>
      </p>
    </div>
  </div>
</section>



  );
};

export default SignUp;
