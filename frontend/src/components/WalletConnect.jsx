// src/components/WalletConnect.jsx
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

const ADMIN_WALLETS = [
  "0x15e3046049d12950f360eea4b6aae5f6dadfb201".toLowerCase(), // <-- put the exact admin address in lowercase
];

export default function WalletConnect({ setAccount }) {
  const [connecting, setConnecting] = useState(false);

  const setRoleFor = (addr) => {
    if (!addr) {
      localStorage.removeItem("role");
      localStorage.removeItem("wallet");
      return;
    }
    const normalized = addr.trim().toLowerCase();
    localStorage.setItem("wallet", addr);
    const role = ADMIN_WALLETS.includes(normalized) ? "admin" : "user";
    localStorage.setItem("role", role);
  };

  const applyAccount = (acc) => {
    setAccount?.(acc || "");
    setRoleFor(acc || "");
  };

  useEffect(() => {
    const init = async () => {
      if (!window.ethereum) return;
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        applyAccount(accounts?.[0] || "");
      } catch {}
      window.ethereum.on?.("accountsChanged", (accs) => applyAccount(accs?.[0] || ""));
    };
    init();
    return () => {
      window.ethereum?.removeAllListeners?.("accountsChanged");
    };
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) {
      toast.error("MetaMask not detected.");
      return;
    }
    setConnecting(true);
    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      applyAccount(accounts?.[0] || "");
      toast.success("Wallet connected");
      // no auto-redirect; use the navbar links (now role-correct)
    } catch (err) {
      toast.error(err?.message || "Wallet connection declined.");
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="w-full bg-gray-100 border-b p-3 flex items-center justify-between">
      <div className="text-sm text-gray-700">
        {localStorage.getItem("wallet")
          ? `Connected: ${localStorage.getItem("wallet").slice(0, 6)}…${localStorage.getItem("wallet").slice(-4)}`
          : "Wallet not connected"}
      </div>
      <button
        onClick={connectWallet}
        disabled={connecting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
      >
        {connecting ? "Connecting..." : "Connect Wallet"}
      </button>
    </div>
  );
}
