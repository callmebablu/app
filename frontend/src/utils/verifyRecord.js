import Web3 from "web3";
const web3 = new Web3();

/**
 * A stable JSON stringifier that guarantees
 * consistent key ordering and array handling.
 */
function stableStringify(obj) {
  if (Array.isArray(obj)) {
    return `[${obj.map(stableStringify).join(",")}]`;
  } else if (obj && typeof obj === "object") {
    return `{${Object.keys(obj)
      .sort()
      .map((key) => `"${key}":${stableStringify(obj[key])}`)
      .join(",")}}`;
  } else {
    return JSON.stringify(obj);
  }
}

/**
 * Clean and normalize a record before hashing.
 * Ensures only relevant fields are included in hash calculation.
 */
function cleanRecord(record) {
  const copy = { ...record };

  // Remove fields that should NOT be hashed
  delete copy.status;
  delete copy.txHash;
  delete copy.blockchainHash;
  delete copy.id;

  // Ensure arrays are consistent
  if (!Array.isArray(copy.linkedDocs)) {
    copy.linkedDocs = [];
  }

  // Normalize numbers (convert numeric strings to actual numbers)
  Object.keys(copy).forEach((key) => {
    if (typeof copy[key] === "string" && !isNaN(copy[key])) {
      copy[key] = Number(copy[key]);
    }
  });

  return copy;
}

/**
 * Verify the integrity of a Firestore record by comparing
 * calculated hash with the blockchain hash.
 */
export function verifyRecord(firestoreRecord) {
  if (!firestoreRecord.blockchainHash) {
    return {
      success: false,
      message: "No blockchain hash found ❌",
    };
  }

  // Clean record for verification
  const cleaned = cleanRecord(firestoreRecord);

  console.log("=== VERIFICATION DEBUG START ===");
  console.log("FIRESTORE RAW OBJECT:", firestoreRecord);
  console.log("CLEANED VERIFICATION PAYLOAD:", JSON.stringify(cleaned, null, 2));

  // Serialize and hash
  const serialized = stableStringify(cleaned);
  console.log("SERIALIZED VERIFICATION DATA:", serialized);

  const calculatedHash = web3.utils.sha3(serialized);
  console.log("CALCULATED HASH:", calculatedHash);
  console.log("BLOCKCHAIN HASH (from Firestore):", firestoreRecord.blockchainHash);
  console.log("=== VERIFICATION DEBUG END ===");

  // Compare hashes
  if (calculatedHash === firestoreRecord.blockchainHash) {
    return {
      success: true,
      message: "Record is authentic ✅",
    };
  } else {
    return {
      success: false,
      message: "Data tampering detected ❌",
    };
  }
}
