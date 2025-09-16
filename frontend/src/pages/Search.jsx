import React, { useState } from "react";
import { db } from "/src/firebaseconfig.js";
import { collection, query, where, getDocs } from "firebase/firestore";
import ViewRecord from "./ViewRecord";

import searchSvg from "../assets/secure3.svg";
import noResultSvg from "../assets/no-data.svg";


const Search = () => {
  const [landId, setLandId] = useState("");
  const [foundRecord, setFoundRecord] = useState(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  const handleSearch = async () => {
    setSearchAttempted(true);
    setFoundRecord(null);
    try {
      const q = query(
        collection(db, "landRecords"),
        where("landId", "==", landId.trim())
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        setFoundRecord({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() });
      }
    } catch (error) {
      console.error("Error searching:", error);
    }
  };

  return (
    <div className="flex w-full min-h-screen">
      {/* Left: Search bar */}
      <div className="w-1/2 p-8 flex flex-col justify-center">
        <h1 className="text-3xl font-bold mb-6">Search Land Record</h1>
        <input
          type="text"
          placeholder="Enter Land ID"
          value={landId}
          onChange={(e) => setLandId(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 mb-4 w-full focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Search
        </button>
      </div>

      {/* Right: Result panel */}
      <div className="w-1/2 bg-gray-50 flex items-center justify-center p-6">
        {!searchAttempted && (
          <img src={searchSvg} alt="Search illustration" className="max-w-md" />
        )}

        {searchAttempted && !foundRecord && (
          <img src={noResultSvg} alt="No result" className="max-w-md" />
        )}

        {foundRecord && <ViewRecord record={foundRecord} />}
      </div>
    </div>
  );
};

export default Search;
