// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Search from "./pages/Search";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import WalletConnect from "./components/WalletConnect";
import LandFormPage from "./pages/LandFormPage";

const App = () => {
  const [account, setAccount] = useState(localStorage.getItem("wallet") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || "");

  // keep account/role state in sync with localStorage (WalletConnect writes these)
  useEffect(() => {
    const sync = () => {
      const w = localStorage.getItem("wallet") || "";
      const r = localStorage.getItem("role") || "";
      if (w !== account) setAccount(w);
      if (r !== role) setRole(r);
    };

    // listen to 'storage' (cross-tab) and a tiny poll as fallback
    const onStorage = (e) => {
      if (e.key === "wallet" || e.key === "role") sync();
    };
    window.addEventListener("storage", onStorage);
    const iv = setInterval(sync, 400);

    return () => {
      window.removeEventListener("storage", onStorage);
      clearInterval(iv);
    };
  }, [account, role]);

  const PrivateRoute = ({ children, allowedRole }) => {
    // always read the current state value
    if (!role) return <Navigate to="/" replace />;
    if (allowedRole && role !== allowedRole) return <Navigate to="/" replace />;
    return children;
  };

  return (
    <Router>
      {/* Wallet connect bar across the app */}
      <WalletConnect setAccount={setAccount} />

      {/* NavBar uses reactive role/account */}
      <NavBar
        isAdmin={role === "admin"}
        isConnected={!!account}
        walletAddress={account}
        userRoute="/userdashboard"
        adminRoute="/admindashboard"
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />

        {/* <Route
          path="/userdashboard"
          element={
            <PrivateRoute allowedRole="user">
              <UserDashboard account={account} />
            </PrivateRoute>
          }
        />

        <Route
          path="/admindashboard"
          element={
            <PrivateRoute allowedRole="admin">
              <AdminDashboard account={account} />
            </PrivateRoute>
          }
        // /> */}
        <Route path="/userdashboard" element={<UserDashboard account={account} />} />
  <Route path="/admindashboard" element={<AdminDashboard account={account} />} />

        <Route
          path="/landform"
          element={
            <PrivateRoute allowedRole="admin">
              <LandFormPage />
            </PrivateRoute>
          }
        />

        <Route path="/walletconnect" element={<WalletConnect setAccount={setAccount} />} />
      </Routes>
    </Router>
  );
};

export default App;
