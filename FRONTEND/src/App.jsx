import { useEffect } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { HomePage } from "./pages/HomePage.jsx";
import Auth from "./pages/Auth.jsx";
import { ProfilePage } from "./pages/ProfilePage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Navbar from "./components/Navbar.jsx";
import { Toaster } from "sonner";
import { useAuthStore } from "./store/useAuthStore.js";

const App = () => {
  const { authUser, checkAuth, isCheckingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <Toaster theme="light" position="top-center" richColors />
      <Navbar />
      <Routes>
        <Route path="/" element={!authUser ? <LandingPage /> : <Navigate to="/homepage" />} />
        <Route path="/landing" element={!authUser ? <LandingPage /> : <Navigate to="/homepage" />} />
        <Route path="/homepage" element={authUser ? <HomePage /> : <Navigate to="/" />} />
        <Route path="/auth" element={authUser ? <Navigate to="/homepage" /> : <Auth />} />
        <Route path="/profile" element={authUser ? <ProfilePage /> : <Navigate to="/" />} />
      </Routes>
    </>
  );
};

export default App;

