import { useEffect, useMemo, useState } from "react";
import { contract, web3 } from "../contractConfig";
import {
  collection,
  updateDoc,
  doc,
  query,
  where,
  onSnapshot
} from "firebase/firestore";
import { db } from "../firebaseConfig";
import { toast } from "react-hot-toast";
import {
  ClipboardList,
  CheckCircle2,
  FileEdit,
  Search as SearchIcon,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import LandForm from "./LandForm";
import { verifyRecord } from "../utils/verifyRecord";


export default function AdminDashboard() {
  // Tabs
  const [tab, setTab] = useState("pending");

  // Wallet
  const [registrarWallet, setRegistrarWallet] = useState("");

  // Pending Records
  const [pendingRecords, setPendingRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [editedRecord, setEditedRecord] = useState(null);
  const [approving, setApproving] = useState(false);

  // Create/Modify Form
  const [showForm, setShowForm] = useState(false);
  const [prefill, setPrefill] = useState(null);

  // Approved Records
  const [approvedRecords, setApprovedRecords] = useState([]);
  const [searchApproved, setSearchApproved] = useState("");

  // Stats
  const [totalCount, setTotalCount] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  // ---- MetaMask connect (admin wallet) ----
  useEffect(() => {
    const getWallet = async () => {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setRegistrarWallet(accounts[0] || "");
      } catch (err) {
        console.error("MetaMask connection error:", err);
        toast.error("Connect MetaMask to use the admin dashboard.");
      }
    };
    getWallet();
  }, []);

  // ---- Real-time listeners for Pending and Approved Records ----
  useEffect(() => {
    // Pending listener
    const pendingQuery = query(collection(db, "landRecords"), where("status", "==", "PENDING"));
    const unsubscribePending = onSnapshot(pendingQuery, (snapshot) => {
      setPendingRecords(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    // Approved listener
    const approvedQuery = query(collection(db, "landRecords"), where("status", "==", "APPROVED"));
    const unsubscribeApproved = onSnapshot(approvedQuery, (snapshot) => {
      setApprovedRecords(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubscribePending();
      unsubscribeApproved();
    };
  }, []);

  // ---- Real-time Stats ----
  useEffect(() => {
    const unsubscribeStats = onSnapshot(collection(db, "landRecords"), (snapshot) => {
      const all = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setTotalCount(all.length);
      setApprovedCount(all.filter((r) => r.status === "APPROVED").length);
      setPendingCount(all.filter((r) => r.status === "PENDING").length);
    });
    return () => unsubscribeStats();
  }, []);

  const handleSelectRecord = (record) => {
    if (record.status === "APPROVED") {
      toast("Record is already approved.");
      return;
    }
    setSelectedRecord(record);
    setEditedRecord({ ...record });
    setTab("pending"); // ensure we're on the pending tab
  };

  const handleFieldChange = (field, value) => {
    setEditedRecord({ ...editedRecord, [field]: value });
  };

  // ---- Approve Record ----
  const handleApprove = async () => {
    if (!registrarWallet) {
      toast.error("Registrar wallet not connected.");
      return;
    }
    if (!selectedRecord || !editedRecord) return;

    setApproving(true);
    try {
      // 1. Prepare hash payload (exclude status)
      const payload = { ...editedRecord, registrarWallet };
      delete payload.status;

      const recordHash = web3.utils.sha3(JSON.stringify(payload));

      // 2. Commit to blockchain
      const receipt = await contract.methods
        .registerLand(editedRecord.landId, recordHash)
        .send({ from: registrarWallet });

      const txHash = receipt.transactionHash;

      // 3. Update Firestore with approved data
      await updateDoc(doc(db, "landRecords", selectedRecord.id), {
        ...editedRecord,
        registrarWallet,
        status: "APPROVED",
        blockchainHash: recordHash,
        txHash,
      });

      toast.success("✅ Record approved and committed to blockchain.");

      // Clear selected state
      setSelectedRecord(null);
      setEditedRecord(null);
    } catch (err) {
      console.error("Blockchain tx failed:", err);
      toast.error(err?.message || "❌ Blockchain approval failed. Please check MetaMask.");
    } finally {
      setApproving(false);
    }
  };

  // ---- Approved List Filter ----
  const filteredApproved = useMemo(() => {
    const s = searchApproved.trim().toLowerCase();
    if (!s) return approvedRecords;
    return approvedRecords.filter((r) => {
      const a = (r.ownerName || "").toLowerCase();
      const b = (r.landId || "").toLowerCase();
      const c = (r.txHash || r.blockchainHash || "").toLowerCase();
      return a.includes(s) || b.includes(s) || c.includes(s);
    });
  }, [searchApproved, approvedRecords]);

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Registrar Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">
              Manage submissions, approve records, and create entries on behalf of citizens.
            </p>
          </div>
          <div className="text-sm">
            <span className="text-gray-600">Connected wallet: </span>
            <span className="font-mono text-blue-700">
              {registrarWallet ? `${registrarWallet.slice(0, 6)}…${registrarWallet.slice(-4)}` : "Not connected"}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 flex items-center gap-2 border-b">
          {[
            { key: "pending", label: "Pending", icon: ClipboardList },
            { key: "create", label: "Create / Modify", icon: FileEdit },
            { key: "approved", label: "Approved", icon: CheckCircle2 },
            { key: "stats", label: "Stats", icon: ShieldCheck },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`inline-flex items-center gap-2 px-3 py-2 -mb-px border-b-2 ${
                tab === key ? "border-brand-500 text-brand-600" : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="mt-6">
          {/* -------- PENDING TAB -------- */}
          {tab === "pending" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* List */}
              <section className="lg:col-span-5 rounded-2xl border bg-white p-4 shadow-[var(--shadow-soft)]">
                <div className="font-semibold text-gray-800">Pending Records</div>
                <p className="text-sm text-gray-600 mb-3">Click a record to review & approve.</p>

                {pendingRecords.length === 0 ? (
                  <div className="py-8 text-gray-500">No pending submissions.</div>
                ) : (
                  <ul className="divide-y">
                    {pendingRecords.map((rec) => (
                      <li
                        key={rec.id}
                        className="py-3 cursor-pointer hover:bg-gray-50 px-2 rounded"
                        onClick={() => handleSelectRecord(rec)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-900">{rec.ownerName || "-"}</div>
                            <div className="text-xs text-gray-600">
                              {rec.location || "-"} — {rec.propertyType || "-"}
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 font-mono">{rec.landId}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Review & Approve */}
              <section className="lg:col-span-7 rounded-2xl border bg-white p-4 shadow-[var(--shadow-soft)]">
                <div className="font-semibold text-gray-800">Review & Edit</div>
                {!selectedRecord || !editedRecord ? (
                  <p className="text-sm text-gray-600 mt-2">Select a pending record to review and approve.</p>
                ) : (
                  <div className="mt-3 space-y-3">
                    <Field
                      label="Owner Name"
                      value={editedRecord.ownerName}
                      onChange={(v) => handleFieldChange("ownerName", v)}
                    />
                    <Field
                      label="Wallet Address"
                      value={editedRecord.ownerWallet}
                      onChange={(v) => handleFieldChange("ownerWallet", v)}
                    />
                    <Field
                      label="Location"
                      value={editedRecord.location}
                      onChange={(v) => handleFieldChange("location", v)}
                    />
                    <Select
                      label="Property Type"
                      value={editedRecord.propertyType}
                      onChange={(v) => handleFieldChange("propertyType", v)}
                      options={["Residential", "Commercial", "Agricultural"]}
                    />

                    {editedRecord.txHash && (
                      <div>
                        <div className="text-sm font-medium text-gray-700">Blockchain Tx (existing)</div>
                        <div className="text-xs font-mono break-all text-blue-700">{editedRecord.txHash}</div>
                      </div>
                    )}

                    <button
                      onClick={handleApprove}
                      disabled={approving}
                      className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-green-600 hover:bg-green-700 text-white px-5 py-2 disabled:opacity-60"
                    >
                      {approving && <Loader2 className="h-4 w-4 animate-spin" />}
                      {approving ? "Approving…" : "Approve & Commit to Blockchain"}
                    </button>
                  </div>
                )}
              </section>
            </div>
          )}

          {/* -------- CREATE / MODIFY TAB -------- */}
          {tab === "create" && (
            <section className="rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)]">
              <div className="font-semibold text-gray-800">Create or Modify a Record</div>
              <p className="text-sm text-gray-600 mt-1">
                Use the citizen form to file on behalf of a user. You can connect your registrar
                wallet for approvals later.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowForm(v => !v)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white px-5 py-2"
                >
                  {showForm ? "Close Form" : "Open Form"}
                </button>

                {selectedRecord && (
                  <button
                    onClick={() => { setPrefill(selectedRecord); setShowForm(true); }}
                    className="inline-flex items-center gap-2 rounded-2xl border px-5 py-2 hover:bg-gray-50"
                    title="Prefill using the selected pending record"
                  >
                    Prefill from selected
                  </button>
                )}
              </div>

              {showForm && (
                <div className="mt-6">
                  <LandForm
                    isAdminContext={true}
                    initialValues={prefill || {}}
                  />
                </div>
              )}
            </section>
          )}

          {/* -------- APPROVED TAB -------- */}
          {tab === "approved" && (
            <section className="rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)]">
              <div className="flex items-center justify-between gap-3">
                <div className="font-semibold text-gray-800">Approved Records</div>
                <div className="relative">
                  <SearchIcon className="h-4 w-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={searchApproved}
                    onChange={(e) => setSearchApproved(e.target.value)}
                    placeholder="Search by owner / land ID / tx hash"
                    className="pl-8 pr-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm w-[260px]"
                  />
                </div>
              </div>

              {filteredApproved.length === 0 ? (
                <div className="py-10 text-gray-500">No approved records match your search.</div>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-gray-600">
                        <th className="py-2 border-b">Owner</th>
                        <th className="py-2 border-b">Land ID</th>
                        <th className="py-2 border-b">Location</th>
                        <th className="py-2 border-b">Tx Hash</th>
                        <th className="py-2 border-b">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredApproved.map((r) => (
                        <tr key={r.id} className="hover:bg-gray-50">
                          <td className="py-2 border-b">{r.ownerName || "-"}</td>
                          <td className="py-2 border-b">
  <button
    onClick={() => {
      const result = verifyRecord(r);
      alert(result.message);
    }}
    className="px-3 py-1 text-xs rounded bg-blue-600 text-white hover:bg-blue-700"
  >
    Verify
  </button>
</td>

                          <td className="py-2 border-b font-mono">{r.landId || "-"}</td>
                          <td className="py-2 border-b">{r.location || "-"}</td>
                          <td className="py-2 border-b">
                            <span className="font-mono text-xs break-all">{r.txHash || r.blockchainHash || "-"}</span>
                          </td>
                          <td className="py-2 border-b">
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-700 px-2 py-0.5 text-xs">
                              <ShieldCheck className="h-3.5 w-3.5" /> APPROVED
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* -------- STATS TAB -------- */}
          {tab === "stats" && (
            <section className="rounded-2xl border bg-white p-6 shadow-[var(--shadow-soft)]">
              <div className="font-semibold text-gray-800">Overview</div>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard label="Total Records" value={totalCount} />
                <StatCard label="Approved" value={approvedCount} />
                <StatCard label="Pending" value={pendingCount} />
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

/* ---------- Mini UI helpers ---------- */
function Field({ label, value, onChange }) {
  return (
    <label className="block">
      <div className="text-sm font-medium text-gray-700">{label}</div>
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
    </label>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <div className="text-sm font-medium text-gray-700">{label}</div>
      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-[var(--shadow-soft)]">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="mt-1 text-2xl font-semibold text-gray-900">{value}</div>
    </div>
  );
}
