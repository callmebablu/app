import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [account, setAccount] = useState(localStorage.getItem("account") || "");
  const [role, setRole] = useState(localStorage.getItem("role") || ""); // "admin" | "user" | ""

  // keep localStorage in sync
  useEffect(() => {
    if (account) localStorage.setItem("account", account);
    else localStorage.removeItem("account");
  }, [account]);

  useEffect(() => {
    if (role) localStorage.setItem("role", role);
    else localStorage.removeItem("role");
  }, [role]);

  const value = useMemo(
    () => ({ account, setAccount, role, setRole }),
    [account, role]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
