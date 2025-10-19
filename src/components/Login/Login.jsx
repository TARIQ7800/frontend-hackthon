import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import showpassword from "../../assets/showpassword.svg";
import hidepassword from "../../assets/hidepassword.svg";
import google from "../../images/google.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "https://backendonly.vercel.app/auth/login",
        { email, password },
        { withCredentials: true }
      );

      localStorage.setItem("user", JSON.stringify({ email }));

      toast.success("Welcome back!", { autoClose: 1000 });

      setTimeout(() => {
        if (email === "admin@gmail.com") {
          navigate("/Dashboard");
        } else {
          navigate("/Home");
        }
      }, 1000);
    } catch (err) {
      toast.error("Login Failed: " + (err.response?.data || err.message), {
        autoClose: 2000,
      });
    }
  };

  const togglePassword = () => setShowPassword((prev) => !prev);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] overflow-hidden relative">
      {/* Decorative blobs */}
      <div className="absolute w-96 h-96 bg-gradient-to-tr from-emerald-400 to-cyan-500 rounded-full blur-[120px] top-[-80px] left-[-100px] opacity-40 animate-pulse"></div>
      <div className="absolute w-80 h-80 bg-gradient-to-tr from-cyan-400 to-emerald-500 rounded-full blur-[100px] bottom-[-60px] right-[-60px] opacity-40 animate-pulse"></div>

      {/* Login Box */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.2)] rounded-3xl p-10 w-[400px] text-center text-white animate-fadeIn">
        {/* Title */}
        <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-emerald-300 to-cyan-400 text-transparent bg-clip-text">
          HealthMate
        </h1>
        <p className="text-sm text-gray-300 mb-8">
          Sehat ka Smart Dost 💚 <br />
          Welcome back to your personal health companion.
        </p>

        {/* Email */}
        <div className="text-left mb-5">
          <label className="block text-sm mb-1 text-emerald-200 font-semibold">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 rounded-lg bg-white/15 border border-white/20 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-white"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="text-left mb-6 relative">
          <label className="block text-sm mb-1 text-emerald-200 font-semibold">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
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

        {/* Links */}
        <div className="flex justify-between text-sm text-emerald-300 mb-6">
          <Link to="/Forget" className="hover:text-cyan-300 transition">
            Forgot password?
          </Link>
          <Link to="/SignUp" className="hover:text-cyan-300 transition">
            Create an account
          </Link>
        </div>

        {/* Login Button */}
        <button
          onClick={login}
          className="w-full py-3 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-lg font-semibold text-gray-900 hover:from-emerald-500 hover:to-cyan-400 transition-all duration-300 active:scale-95 shadow-lg"
        >
          Sign In
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-500/30" />
          <span className="mx-2 text-xs text-gray-400">OR</span>
          <hr className="flex-grow border-gray-500/30" />
        </div>

        {/* Google Login */}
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

export default Login;
