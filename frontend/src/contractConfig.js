// src/contractConfig.js
import Web3 from "web3";
import LandRegistry from "./contracts/LandRegistry.json"; // <- keep ABI inside src/contracts/

// 🔐 Replace this with your deployed address from `truffle migrate`
export const CONTRACT_ADDRESS = "0x9f7c6D032f7dd86C59c66A14CAd07Bc5875426E6";

// Init Web3 (uses MetaMask provider if available)
let web3;
if (typeof window !== "undefined" && window.ethereum) {
  web3 = new Web3(window.ethereum);
} else {
  console.warn("MetaMask not detected. Web3 features will be limited.");
  // Optional: fallback provider (local Ganache) — uncomment if you want auto fallback
  // web3 = new Web3("http://127.0.0.1:7545");
}

// Guard: only create contract instance if we have both web3 and a valid address
export const contract =
  web3 && CONTRACT_ADDRESS && LandRegistry?.abi
    ? new web3.eth.Contract(LandRegistry.abi, CONTRACT_ADDRESS)
    : null;

export { web3 };
