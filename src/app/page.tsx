// src/app/page.tsx

"use client";

import { ConnectButton, useActiveAccount, useWalletBalance, useActiveWallet } from "thirdweb/react";
import { client } from "../client";
import { defineChain } from "thirdweb/chains";
import { wrapFetchWithPayment } from "thirdweb/x402";

export default function Home() {
  // Get wallet and account information
  const account = useActiveAccount();
  const wallet = useActiveWallet();

 // Wrap fetch for x402 payment (if wallet connected)
  const fetchWithPay =
  wallet ? wrapFetchWithPayment(fetch, client, wallet) : null;

  // Function to access premium content via protected route
  async function accessPremium() 
  {
    if (!fetchWithPay) return;
    try
    {
      const res = await fetchWithPay("/api/premium");
      const data = await res.json();
      console.log(data);
    }
    catch (err) 
    {
      console.error(err);
    }
  }

  // Get wallet balance for the connected account
  const { data: balance, isLoading } = useWalletBalance({
    client,
    address: account?.address,
    chain: defineChain(11155111), //Sepolia ETH
  });

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>
        My Digital Store
        </h1>

      <p style={{ marginBottom: "1.25rem" }}>
        I sell access to premium content and tools.
      </p>

      <p style={{ marginBottom: "1.25rem" }}>
        You can buy more of my stuff by paying here:
      </p>


     <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>

     {/* Wallet connection box */}
     <div
     style={{
      padding: "1rem",
      border: "1px dashed #999",
      width: "20rem",
      textAlign: "left",
    }}
    >
      <ConnectButton
      client={client}
      connectButton={{ label: "Connect Wallet" }}
      />
      </div>
      
      {/* Premium access box */}
      <div
      style={{
        padding: "1rem",
        paddingLeft: "30px",
        border: "1px dashed #999",
        width: "20rem",
        textAlign: "left",
      }}
      >
        <button
        onClick={accessPremium}
        style={{
          padding: "16px 16px",
          backgroundColor: "#fff",
          color: "#111",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
        >
          Access Premium Content
          </button>
      </div>
    </div>

        {/*Display wallet info if connected*/}
        {account && (
          <div style={{ marginTop: "1rem", paddingTop: "1rem"}}>
            <p>Wallet address: {account.address}</p>
            <p>
              Wallet balance:{" "}
              {isLoading
              ? "Loading..."
              : `${balance?.displayValue} ${balance?.symbol}`}
            </p>
          </div>
          )}
    </main>
  );
}
