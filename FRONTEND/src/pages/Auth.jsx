import React, { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore.js";
import { Mail, Lock, User } from "lucide-react";
import authImage from "../assets/auth_illustration.png";

const Auth = () => {
  const { login, signup, isLoggingIn, isSigningUp } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const navigate = useNavigate();

  const validateSignup = () => {
    if (!firstName.trim()) { toast.error("First Name is Required"); return false; }
    if (!lastName.trim()) { toast.error("Last Name is Required"); return false; }
    if (!email.trim()) { toast.error("Email is Required"); return false; }
    if (!password) { toast.error("Password is Required"); return false; }
    if (password !== confirmPassword) { toast.error("Passwords must match"); return false; }
    return true;
  };

  const validateLogin = () => {
    if (!email.trim()) { toast.error("Email is required"); return false; }
    if (!password) { toast.error("Password is required"); return false; }
    return true;
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    if (isLogin) {
      if (!validateLogin()) return;
      const success = await login({ email, password });
      if (success) navigate("/homepage");
    } else {
      if (!validateSignup()) return;
      const success = await signup({ email, password, firstName, lastName });
      if (success) navigate("/homepage");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#fafbfc] font-sans relative p-4">
      
      {/* Background Soft Blobs */}
      <div style={{
        position: 'absolute', top: '10%', left: '-5%', width: '30vw', height: '30vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.15) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <div className="relative z-10 w-full max-w-5xl bg-white rounded-[32px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] flex flex-col md:flex-row overflow-hidden border border-slate-100">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
          
          <h1 className="text-4xl font-extrabold text-[#1e1b4b] mb-8 leading-tight">
            Welcome to <br/> Sniply
          </h1>

          {/* Toggle switch */}
          <div className="flex items-center bg-slate-100/80 rounded-full p-1.5 mb-8 max-w-[280px] relative">
            <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#5b21b6] rounded-full transition-transform duration-300 ease-in-out ${isLogin ? 'translate-x-0' : 'translate-x-[100%] ml-3'}`} />
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 text-sm font-bold z-10 transition-colors ${isLogin ? 'text-white' : 'text-slate-500'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 text-sm font-bold z-10 transition-colors ${!isLogin ? 'text-white' : 'text-slate-500'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="flex flex-col gap-5">
            
            {!isLogin && (
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">First Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-[#8b5cf6] focus:bg-white transition-colors" />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-[#8b5cf6] focus:bg-white transition-colors" />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-[#8b5cf6] focus:bg-white transition-colors" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-[#8b5cf6] focus:bg-white transition-colors" />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="password" placeholder="Confirm your password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-slate-50/50 border border-slate-200 rounded-full text-sm font-medium focus:outline-none focus:border-[#8b5cf6] focus:bg-white transition-colors" />
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoggingIn || isSigningUp}
              className="w-full mt-4 py-4 rounded-full text-white font-bold text-[15px] shadow-[0_8px_20px_-5px_rgba(139,92,246,0.5)] hover:shadow-[0_12px_25px_-5px_rgba(139,92,246,0.6)] transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #ea580c 100%)' }}>
              {isLogin ? (isLoggingIn ? "Logging in..." : "Login") : (isSigningUp ? "Signing up..." : "Sign Up")}
            </button>
          </form>

        </div>

        {/* Right Side: Illustration */}
        <div className="hidden md:flex w-1/2 bg-[#2d1b54] items-center justify-center relative overflow-hidden">
          {/* Subtle gradient overlays on illustration background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1e103c] via-transparent to-[#4c2b8c] opacity-80" />
          <img 
            src={authImage} 
            alt="Cloud Architecture" 
            className="w-[85%] object-contain relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out" 
          />
        </div>

      </div>
    </div>
  );
};

export default Auth;
