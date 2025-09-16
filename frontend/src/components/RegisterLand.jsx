// src/components/RegisterLand.jsx
import { useState } from "react";
import { contract } from "../contractConfig";
import { toast } from "react-hot-toast";

export default function RegisterLand({ account }) {
  const [landId, setLandId] = useState("");
  const [metadataHash, setMetadataHash] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!account) {
      toast.error("Connect your wallet first.");
      return;
    }
    if (!landId.trim() || !metadataHash.trim()) {
      toast.error("Please enter both Land ID and Metadata Hash.");
      return;
    }

    setLoading(true);
    try {
      const tx = await contract.methods
        .registerLand(landId.trim(), metadataHash.trim())
        .send({ from: account });

      toast.success("Land registered on-chain!");
      setLandId("");
      setMetadataHash("");
      console.log("Tx receipt:", tx);
    } catch (err) {
      console.error(err);
      toast.error("Transaction failed. Check MetaMask/network.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 w-full max-w-md p-5 bg-white border rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Register Land (Direct On-Chain)</h2>

      <label className="block text-sm font-medium mb-1">Land ID</label>
      <input
        type="text"
        value={landId}
        onChange={(e) => setLandId(e.target.value)}
        placeholder="e.g., SALE-98765-WGL"
        className="w-full border rounded px-3 py-2 mb-3"
      />

      <label className="block text-sm font-medium mb-1">Metadata / Record Hash</label>
      <input
        type="text"
        value={metadataHash}
        onChange={(e) => setMetadataHash(e.target.value)}
        placeholder="0x... (hash of verified record bundle)"
        className="w-full border rounded px-3 py-2 mb-4"
      />

      <button
        onClick={handleRegister}
        disabled={loading}
        className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Registering..." : "Register Land"}
      </button>

      <p className="text-xs text-gray-500 mt-3">
        Note: This is a developer/admin utility for quick testing. In the live flow, the
        Registrar approves a pending record in the dashboard, which then commits the hash on-chain.
      </p>
    </div>
  );
}
