// src/components/NavBar.jsx
import React, { useMemo, useState, useEffect } from "react";
import { NavLink, useLocation, matchPath } from "react-router-dom";

function DemoNotice() {
  return (
    <div
      className="w-full bg-blue-50 text-blue-900 border-b border-blue-200 px-3 md:px-4 py-2 text-sm flex items-center gap-2"
      role="status"
      aria-live="polite"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor"/>
        <path d="M12 8v6m0 4h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <span className="font-medium">Demo Prototype</span>
      <span className="opacity-80">
        Not an official Telangana service; records are synthetic and have no legal validity. Do not submit real personal info.
      </span>
    </div>
  );
}

export default function Navbar({
  isAdmin: isAdminProp,
  isConnected: isConnectedProp,
  walletAddress: walletProp = "",
  onConnect, // optional; if omitted we hide the button
  userRoute = "/userdashboard",              // ← match App routes
  adminRoute = "/admindashboard",            // ← match App routes
}) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  // allow working without props by reading localStorage (fallback)
  const [wallet, setWallet] = useState(walletProp || localStorage.getItem("wallet") || "");
  const [role, setRole] = useState(isAdminProp ? "admin" : (localStorage.getItem("role") || ""));

  useEffect(() => {
    const sync = () => {
      setWallet(walletProp || localStorage.getItem("wallet") || "");
      setRole(isAdminProp ? "admin" : (localStorage.getItem("role") || ""));
    };
    const iv = setInterval(sync, 500); // lightweight sync (can replace with context later)
    return () => clearInterval(iv);
  }, [walletProp, isAdminProp]);

  const isConnected = isConnectedProp ?? !!wallet;
  const isAdmin = isAdminProp ?? role === "admin";

  // treat these as "user area"
  const userPatterns = [userRoute, `${userRoute}/*`, "/user", "/user/*"];
  const isOnUserArea = userPatterns.some((p) => matchPath({ path: p, end: false }, pathname));
  const isOnAdminArea = !!matchPath({ path: adminRoute, end: false }, pathname) ||
                        !!matchPath({ path: `${adminRoute}/*`, end: false }, pathname);
  const baseLinks = [
    { to: "/", label: "Home", hide: pathname === "/" },
    ...(!isAdmin ? [{ to: userRoute, label: "User Dashboard", hide: isOnUserArea }] : []),
    ...(isAdmin ? [{ to: adminRoute, label: "Admin Dashboard", hide: isOnAdminArea }] : []),
  ];
                        

  const links = useMemo(() => baseLinks.filter((l) => !l.hide), [pathname, isAdmin]);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-xl hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-500 ${
      isActive ? "bg-gray-100" : ""
    }`;

    

  const shortAddr = wallet ? `${wallet.slice(0, 6)}…${wallet.slice(-4)}` : "";

  return (
    <>
      <DemoNotice />
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b">
        <nav className="container mx-auto flex h-14 items-center justify-between px-3">
          {/* Left: brand */}
          <div className="text-lg font-semibold tracking-tight">LandChain</div>
          

          {/* Right: links + wallet */}
          <div className="hidden md:flex items-center gap-1">
            <ul className="flex items-center gap-1 mr-2">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} className={linkClass} aria-current={pathname.startsWith(l.to) ? "page" : undefined}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Wallet pill or (optional) connect button */}
            {isConnected ? (
              <span className="px-3 py-2 rounded-xl bg-gray-100 text-gray-800 text-sm select-all">{shortAddr}</span>
            ) : onConnect ? (
              <button
                onClick={onConnect}
                className="px-4 py-2 rounded-2xl bg-brand-500 text-white hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                Connect Wallet
              </button>
            ) : null}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center rounded-xl px-3 py-2 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </nav>
      </header>

      {/* Mobile panel */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <ul className="container mx-auto px-3 py-2 space-y-1">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className="block px-3 py-2 rounded-xl hover:bg-gray-100"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2">
              {isConnected ? (
                <span className="block px-3 py-2 rounded-xl bg-gray-100 text-gray-800 text-sm select-all">
                  {shortAddr}
                </span>
              ) : null}
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
