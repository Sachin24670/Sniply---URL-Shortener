import React from 'react';
import { Zap, User, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore.js';

const Navbar = () => {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="relative z-50 flex items-center justify-between px-6 md:px-20 py-4 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <Link to={authUser ? "/homepage" : "/"} className="flex items-center gap-2 transition-opacity hover:opacity-80">
        <div className="flex items-center justify-center w-8 h-8 rounded-full border-[2.5px] border-[#4c35b3] text-[#4c35b3]">
          <Zap className="w-4 h-4 fill-current" />
        </div>
        <span className="text-xl font-bold tracking-tight text-[#1e1b4b]">
          sniply
        </span>
      </Link>
      
      <div className="flex items-center gap-6">
        {authUser ? (
          <>
            <Link to="/homepage" className="text-sm font-semibold text-slate-600 hover:text-[#4c35b3] transition-colors">
              Dashboard
            </Link>
            <Link to="/profile" className="text-sm font-semibold text-slate-600 hover:text-[#4c35b3] transition-colors">
              My URLs
            </Link>
            <Link to="/profile" className="text-sm font-semibold text-slate-600 hover:text-[#4c35b3] transition-colors">
              Analytics
            </Link>
            
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6 ml-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-[#4c35b3] font-bold text-sm">
                {authUser.firstName ? authUser.firstName[0].toUpperCase() : <User className="w-4 h-4" />}
              </div>
              <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-xl transition-all border border-slate-200 text-[#1e293b] hover:bg-slate-50 hover:text-red-600 hover:border-red-100">
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-[#4c35b3] transition-colors">
              Home
            </Link>
            <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-[#4c35b3] transition-colors">
              Features
            </Link>
            <div className="flex items-center gap-3 border-l border-slate-200 pl-6 ml-2">
              <Link to="/auth" className="text-sm font-semibold text-[#334155] hover:text-[#1e1b4b] transition-colors px-2">
                Log in
              </Link>
              <Link to="/auth" className="text-sm font-semibold px-5 py-2 rounded-full text-white transition-all shadow-md hover:shadow-lg"
                style={{ background: '#4c35b3' }}>
                Sign Up
              </Link>
            </div>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
