import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Forget = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const forgetPassword = async () => {
    if (!email) {
      toast.error("Please enter your email!");
      return;
    }

    try {
      const res = await axios.post(
        "https://backendonly.vercel.app/auth/forget-password",
        { email },
        { withCredentials: true }
      );

      toast.success(res.data.message || "Reset link sent to your email!", {
        autoClose: 1000,
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to send reset link!",
        { autoClose: 2000 }
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 via-blue-100 to-white">
      {/* Glass Card */}
      <div className="bg-white/40 backdrop-blur-lg border border-white/30 shadow-2xl rounded-3xl p-10 w-[400px] relative overflow-hidden">
        {/* Glowing Circles */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-300/40 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-300/40 blur-3xl rounded-full"></div>

        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center text-green-700 drop-shadow-md mb-3">
          Forgot Password?
        </h1>
        <p className="text-center text-gray-700 mb-8 text-sm leading-relaxed">
          Apna registered email likho 📧 <br />
          Hum tumhe ek reset link bhejenge.
        </p>

        {/* Email Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your registered email"
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-4 focus:ring-green-400/50 placeholder-gray-400 transition-all"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Send Reset Link Button */}
        <button
          onClick={forgetPassword}
          className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg hover:opacity-90 transition-all duration-300 active:scale-95"
        >
          Send Reset Link
        </button>

        {/* Back to Login */}
        <div className="text-sm text-center mt-6 text-green-800 font-medium">
          Back to{" "}
          <Link
            to="/"
            className="underline hover:text-blue-600 transition-all"
          >
            Sign In
          </Link>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-600 mt-8 text-center italic">
          “Password bhool jao lekin apni sehat ka khayal rakhna na bhoolo 💚”
        </p>
      </div>
    </div>
  );
};

export default Forget;
