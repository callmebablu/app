// src/pages/UserDashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ add
import LandForm from "./LandForm";
import ApprovedRecords from "./ApprovedRecords";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import Button from "../components/ui/Button";
import { BadgeCheck, Copy, Check, Wallet } from "lucide-react";

// Simple error boundary to prevent blank screens if a child throws
class SafeBoundary extends React.Component {
  constructor(props){ super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(){ return { hasError: true }; }
  componentDidCatch(err){ /* optional: log */ }
  render(){ return this.state.hasError ? <div className="text-red-600 text-sm">Something went wrong loading this section.</div> : this.props.children; }
}

export default function Dashboard({ account }) {
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  //  Guard: if an admin hits /userdashboard, bounce them to /admindashboard
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "admin") {
      navigate("/admindashboard", { replace: true });
    }
  }, [navigate]);

  const shortAddr = (addr) => (addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "");

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(account || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-900 text-center">
          Landowner Dashboard
        </h1>

        {account ? (
          <>
            {/* Connected Wallet */}
            <Card>
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-100">
                      <Wallet className="h-5 w-5 text-gray-700" />
                    </span>
                    <div>
                      <p className="text-xs text-gray-500">Connected wallet</p>
                      <p className="font-mono text-sm text-gray-900 break-all">{account}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-700 px-2.5 py-1 text-xs font-medium">
                      <BadgeCheck className="h-4 w-4" />
                      Connected
                    </span>
                    <Button variant="ghost" size="sm" className="gap-2" onClick={copyAddress} aria-label="Copy wallet address">
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? "Copied" : shortAddr(account)}
                    </Button>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-600">
                  Tip: Keep this wallet connected while submitting land details so approvals can be linked to your address.
                </p>
              </CardContent>
            </Card>

            {/* Register New Land */}
            <Card>
              <CardHeader className="p-5 border-b">
                <h2 className="text-xl font-semibold text-gray-900">Register New Land</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Fill in your property details and submit for registrar verification.
                </p>
              </CardHeader>
              <CardContent className="p-5">
                <SafeBoundary>
                  <LandForm />
                </SafeBoundary>
              </CardContent>
            </Card>

            {/* Approved Records */}
            <Card>
              <CardHeader className="p-5 border-b">
                <h2 className="text-xl font-semibold text-gray-900">Your Approved Land Records</h2>
                <p className="mt-1 text-sm text-gray-600">
                  These records are approved and committed to the blockchain. You can view tx hashes and download receipts.
                </p>
              </CardHeader>
              <CardContent className="p-5">
                <SafeBoundary>
                  <ApprovedRecords userWallet={account} />
                </SafeBoundary>
              </CardContent>
            </Card>
          </>
        ) : (
          <Card>
            <CardContent className="p-5 text-center">
              <p className="text-sm text-gray-700">Please connect your wallet to continue.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
