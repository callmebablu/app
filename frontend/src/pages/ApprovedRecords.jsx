import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

export default function ApprovedRecords({ userWallet }) {
  const [approvedRecords, setApprovedRecords] = useState([]);

  useEffect(() => {
    const fetchApprovedRecords = async () => {
      try {
        const snapshot = await getDocs(collection(db, "landRecords"));
        const approved = snapshot.docs
          .map((docItem) => ({ id: docItem.id, ...docItem.data() }))
          .filter((rec) => rec.status === "APPROVED" && rec.ownerWallet === userWallet);
        setApprovedRecords(approved);
      } catch (error) {
        console.error("Error fetching approved records:", error);
      }
    };
    fetchApprovedRecords();
  }, [userWallet]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow rounded-lg mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Approved Land Records</h2>

      {approvedRecords.length === 0 ? (
        <p className="text-gray-500">No approved records found for this wallet.</p>
      ) : (
        approvedRecords.map((record, index) => (
          <div key={index} className="mb-6 border rounded p-4 bg-gray-50">
            <h3 className="text-lg font-semibold mb-2">{record.landId}</h3>
            <p><span className="font-medium">Owner:</span> {record.ownerName}</p>
            <p><span className="font-medium">Location:</span> {record.location}</p>
            <p><span className="font-medium">Property Type:</span> {record.propertyType}</p>
            <p><span className="font-medium">Area:</span> {record.area} sq. yards</p>
            <p><span className="font-medium">Approved Hash:</span> <code className="text-blue-600 break-all">{record.blockchainHash}</code></p>
            <p>
              <span className="font-medium">Transaction:</span>
              <a
                href={`https://etherscan.io/tx/${record.txHash}`} // Adjust for testnet if needed
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline ml-1"
              >
                View on Explorer
              </a>
            </p>

            {/* Blockchain Ownership Proof */}
            <div className="mt-4 bg-gray-100 p-3 rounded border">
              <p className="text-sm font-semibold mb-1">Ownership Proof:</p>
              <pre className="text-xs bg-white p-2 rounded overflow-auto max-h-60">
                {JSON.stringify(record, null, 2)}
              </pre>
              <button
                className="mt-2 bg-blue-600 text-white px-3 py-1 rounded text-sm"
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(record, null, 2));
                  alert("Proof copied to clipboard!");
                }}
              >
                📋 Copy Proof
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
