import { Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage.jsx";
import Auth from "./pages/auth/index.jsx";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </>
  );
};

export default App;
