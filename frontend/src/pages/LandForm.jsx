// src/pages/LandForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { toast } from "react-hot-toast";

export default function LandForm({
  isAdminContext = false,           // optional: if opened by admin
  initialValues = {},               // optional: prefill values
  onSubmitted,                      // optional: callback after successful submit
  redirectAfterSubmit = false,      // optional: auto-redirect after submit
}) {
  const navigate = useNavigate();

  const [ownerName, setOwnerName] = useState(initialValues.ownerName || "");
  const [ownerWallet, setOwnerWallet] = useState(initialValues.ownerWallet || "");
  const [propertyType, setPropertyType] = useState(initialValues.propertyType || "Residential");
  const [area, setArea] = useState(initialValues.area || "");
  const [location, setLocation] = useState(initialValues.location || "");
  const [docDate, setDocDate] = useState(initialValues.docDate || "");
  const [landId, setLandId] = useState(initialValues.landId || "");
  const [linkedDocs, setLinkedDocs] = useState(
    initialValues.linkedDocs?.length ? initialValues.linkedDocs : [{ docType: "", docNumber: "", docDate: "" }]
  );
  const [submitting, setSubmitting] = useState(false);

  const handleAddLinkedDoc = () =>
    setLinkedDocs((prev) => [...prev, { docType: "", docNumber: "", docDate: "" }]);

  const validate = () => {
    if (!ownerName.trim()) return "Owner name is required";
    if (!ownerWallet.trim() || !ownerWallet.startsWith("0x") || ownerWallet.length !== 42)
      return "Enter a valid wallet address (0x… 42 chars)";
    if (!landId.trim()) return "Land ID is required";
    if (!area || Number(area) <= 0) return "Area must be a positive number";
    if (!location.trim()) return "Location is required";
    if (!docDate) return "Document date is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }

    const formData = {
      landId: landId.trim(),
      ownerName: ownerName.trim(),
      ownerWallet: ownerWallet.trim(),
      propertyType,
      area: Number(area),
      location: location.trim(),
      docDate,
      linkedDocs,
      status: "PENDING",
    };

    try {
      setSubmitting(true);

      // Uniqueness check for landId
      const q = query(collection(db, "landRecords"), where("landId", "==", formData.landId));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        toast.error("This Land ID already exists in the system.");
        return;
      }

      await addDoc(collection(db, "landRecords"), formData);
      toast.success("Form submitted for verification!");

      onSubmitted?.(formData);

      if (redirectAfterSubmit) {
        navigate(isAdminContext ? "/admindashboard" : "/userdashboard", { replace: true });
      } else {
        // reset for next entry
        setOwnerName("");
        setOwnerWallet("");
        setPropertyType("Residential");
        setArea("");
        setLocation("");
        setDocDate("");
        setLandId("");
        setLinkedDocs([{ docType: "", docNumber: "", docDate: "" }]);
      }
    } catch (error) {
      console.error("Submission failed:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto p-6 bg-white shadow rounded-lg space-y-4">
      <h2 className="text-2xl font-bold text-gray-700">
        {isAdminContext ? "Create / Modify Land Record" : "Land Registration Form"}
      </h2>

      {/* Owner Details */}
      <div>
        <label className="block font-semibold">Owner Name:</label>
        <input
          type="text"
          value={ownerName}
          onChange={(e) => setOwnerName(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">Owner Wallet Address:</label>
        <input
          type="text"
          value={ownerWallet}
          onChange={(e) => setOwnerWallet(e.target.value)}
          className="w-full border p-2 rounded font-mono"
          placeholder="0x…"
          required
        />
      </div>

      {/* Property Details */}
      <div>
        <label className="block font-semibold">Property Type:</label>
        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option>Residential</option>
          <option>Commercial</option>
          <option>Agricultural</option>
        </select>
      </div>

      <div>
        <label className="block font-semibold">Area (in sq. yards):</label>
        <input
          type="number"
          step="any"
          min="0"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">Location:</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block font-semibold">Document Date:</label>
        <input
          type="date"
          value={docDate}
          onChange={(e) => setDocDate(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      {/* Linked Documents */}
      <div>
        <h3 className="font-semibold text-gray-700">Linked Documents (Ownership History)</h3>
        {linkedDocs.map((doc, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="Doc Type"
              value={doc.docType}
              onChange={(e) => {
                const next = [...linkedDocs];
                next[index].docType = e.target.value;
                setLinkedDocs(next);
              }}
              className="border p-2 rounded w-1/3"
            />
            <input
              type="text"
              placeholder="Doc Number"
              value={doc.docNumber}
              onChange={(e) => {
                const next = [...linkedDocs];
                next[index].docNumber = e.target.value;
                setLinkedDocs(next);
              }}
              className="border p-2 rounded w-1/3"
            />
            <input
              type="date"
              placeholder="Doc Date"
              value={doc.docDate}
              onChange={(e) => {
                const next = [...linkedDocs];
                next[index].docDate = e.target.value;
                setLinkedDocs(next);
              }}
              className="border p-2 rounded w-1/3"
            />
          </div>
        ))}
        <button type="button" onClick={handleAddLinkedDoc} className="bg-blue-600 text-white px-3 py-1 rounded">
          + Add Linked Doc
        </button>
      </div>

      {/* Land ID */}
      <div>
        <label className="block font-semibold">Enter Land ID (Your Current Document Number):</label>
        <input
          type="text"
          value={landId}
          onChange={(e) => setLandId(e.target.value)}
          placeholder="E.g., SALE-98765-WGL"
          className="w-full border p-2 rounded"
          required
        />
        <p className="text-sm text-gray-500 mt-1">
          Use the document number from your current ownership document.
        </p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className="bg-green-600 text-white px-6 py-2 rounded font-semibold hover:bg-green-700 disabled:opacity-60"
      >
        {submitting ? "Submitting…" : "Submit for Verification"}
      </button>
    </form>
  );
}
