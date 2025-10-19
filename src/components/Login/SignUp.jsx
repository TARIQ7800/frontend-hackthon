import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import showpassword from "../../assets/showpassword.svg";
import hidepassword from "../../assets/hidepassword.svg";
import google from "../../images/google.png";

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword((prev) => !prev);

  const signUp = async () => {
    try {
      const res = await axios.post(
        "https://backendonly.vercel.app/auth/signup",
        { firstName, lastName, email, password },
        { withCredentials: true }
      );
      toast.success("Account created successfully!", { autoClose: 1000 });
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      toast.error("Signup Failed: " + (err.response?.data || err.message), {
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] overflow-hidden relative">
      {/* Background Decorative Blobs */}
      <div className="absolute w-[420px] h-[420px] bg-gradient-to-tr from-emerald-400 to-cyan-500 rounded-full blur-[120px] top-[-90px] left-[-100px] opacity-40 animate-pulse"></div>
      <div className="absolute w-[380px] h-[380px] bg-gradient-to-tr from-cyan-400 to-emerald-500 rounded-full blur-[100px] bottom-[-80px] right-[-80px] opacity-40 animate-pulse"></div>

      {/* SignUp Card */}
      <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.2)] rounded-3xl p-10 w-[420px] text-center text-white animate-fadeIn">
        {/* Header */}
        <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-emerald-300 to-cyan-400 text-transparent bg-clip-text">
          HealthMate Sign Up
        </h1>
        <p className="text-gray-300 text-sm mb-8">
          Sehat ka Smart Dost 💚 <br />
          Join now to begin your smart health journey.
        </p>

        {/* Input Fields */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <input
            type="text"
            placeholder="First Name"
            className="w-full p-3 rounded-lg bg-white/15 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-white"
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-full p-3 rounded-lg bg-white/15 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-white"
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div className="mb-5">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-lg bg-white/15 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-white"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6 relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            className="w-full p-3 rounded-lg bg-white/15 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 pr-10 text-white"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <img
            src={showPassword ? hidepassword : showpassword}
            alt="toggle"
            onClick={togglePassword}
            className="w-5 absolute right-3 top-10 cursor-pointer opacity-70 hover:opacity-100 transition"
          />
        </div>

        {/* Remember + Already Have Account */}
        <div className="flex justify-between items-center text-sm text-emerald-300 mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="accent-emerald-400 cursor-pointer"
            />
            Remember me
          </label>
          <span>
            Already have an account?{" "}
            <Link to="/" className="underline hover:text-cyan-300">
              Sign In
            </Link>
          </span>
        </div>

        {/* Sign Up Button */}
        <button
          onClick={signUp}
          className="w-full py-3 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-lg font-semibold text-gray-900 hover:from-emerald-500 hover:to-cyan-400 transition-all duration-300 active:scale-95 shadow-lg"
        >
          Sign Up
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-500/30" />
          <span className="mx-2 text-xs text-gray-400">OR</span>
          <hr className="flex-grow border-gray-500/30" />
        </div>

        {/* Google Signup */}
        <div className="flex justify-center">
          <div className="border border-white/20 py-2 px-6 rounded-lg cursor-pointer hover:bg-white/10 transition-all active:scale-95 flex items-center gap-3 shadow-inner">
            <img src={google} alt="Google" className="w-5" />
            <span className="font-medium text-emerald-200">
              Continue with Google
            </span>
          </div>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-400 mt-8 italic leading-relaxed">
          “AI is for understanding only, not for medical advice.” <br />
          <span className="text-emerald-300">
            Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
