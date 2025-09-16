// src/pages/ViewRecord.jsx
import React, { useEffect, useState } from "react";
import { db } from "/src/firebaseconfig.js"; // adjust path if needed
import { doc, getDoc } from "firebase/firestore";
import { useParams } from "react-router-dom";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { ShieldCheck, Copy, Check, ExternalLink, Download } from "lucide-react";

export default function ViewRecord({ record: propRecord }) {
  const { landId } = useParams();
  const [record, setRecord] = useState(propRecord || null);
  const [loading, setLoading] = useState(!propRecord);
  const [copied, setCopied] = useState(false);
  const [showFull, setShowFull] = useState(false);

  useEffect(() => {
    const fetchRecord = async () => {
      if (!landId || propRecord) return;
      try {
        setLoading(true);
        const snap = await getDoc(doc(db, "landRecords", landId));
        if (snap.exists()) setRecord({ id: snap.id, ...snap.data() });
      } finally {
        setLoading(false);
      }
    };
    fetchRecord();
  }, [landId, propRecord]);

  const toDate = (ts) => {
    if (!ts) return null;
    if (typeof ts?.toDate === "function") return ts.toDate();
    if (typeof ts === "number") return new Date(ts);
    return new Date(ts);
  };

  const short = (str, n = 10) =>
    !str ? "" : str.length <= n * 2 ? str : `${str.slice(0, n)}…${str.slice(-n)}`;

  const copy = async (v = "") => {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    } catch {}
  };

  const generatePDF = () => {
    if (!record) return;
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Land Record Proof", 20, 20);
    doc.autoTable({
      startY: 30,
      head: [["Field", "Value"]],
      body: [
        ["Owner Name", record.ownerName || "-"],
        ["Land ID", record.landId || landId || "-"],
        ["Blockchain Hash", record.txHash || "-"],
        ["Timestamp", toDate(record.timestamp)?.toLocaleString() || "-"],
      ],
    });
    doc.save(`LandRecord-${record.landId || landId}.pdf`);
  };

  if (loading) return <div className="text-gray-500">Loading record…</div>;
  if (!record) return <div className="text-red-600">No record found.</div>;

  const tx = record.txHash || "";

  return (
    <div className="w-full max-w-2xl">
      <div className="rounded-2xl bg-white shadow-[var(--shadow-soft)] border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900">Land Record Details</h2>
          {record.status === "APPROVED" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-700 px-2.5 py-1 text-xs font-medium">
              <ShieldCheck className="h-4 w-4" /> Block Chain Verified
            </span>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4">
          <div>
            <p className="text-xs text-gray-500">Owner Name</p>
            <p className="text-gray-900 font-medium">{record.ownerName || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Land ID</p>
            <p className="text-gray-900 font-medium">{record.landId || landId || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Blockchain Tx</p>
            <div className="mt-1 flex items-start gap-2">
              <code
                className={`font-mono text-sm text-blue-700 bg-blue-50 px-2 py-1 rounded break-all ${
                  showFull ? "" : "truncate max-w-[22rem]"
                }`}
                title={tx}
              >
                {showFull ? tx : short(tx, 12)}
              </code>
              <button
                onClick={() => copy(tx)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-sm"
                aria-label="Copy transaction hash"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                onClick={() => setShowFull((v) => !v)}
                className="text-sm text-gray-600 hover:text-gray-800"
              >
                {showFull ? "Show less" : "Show full"}
              </button>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500">Timestamp</p>
            <p className="text-gray-900">{toDate(record.timestamp)?.toLocaleString() || "-"}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            onClick={generatePDF}
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-2xl"
          >
            <Download className="h-4 w-4" /> Download Proof
          </button>
          {/* Placeholder explorer link (Ganache has none) */}
          {tx && (
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-1 text-blue-600 hover:underline"
            >
              View on chain <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
