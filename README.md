# A Real-World Case Study: Integrating x402 into a Next.js App Router Application

This repository documents a full integration attempt of x402 within a Next.js App Router environment — what works, what doesn’t, and why.

Rather than a polished tutorial, this is a transparent engineering case study that explores real-world integration friction between x402 and an existing Next.js setup.

---

## 🎯 Who This Is For

- DevRel teams improving framework coverage
- Engineers evaluating x402 integration effort in Next.js
- Teams planning payment-gated APIs using Next.js App Router

---

## 🎯 Objective

To integrate x402-based payment gating into a Next.js App Router application and evaluate:

- Wallet connection flow
- 402 response handshake
- Payment negotiation
- Protected route enforcement
- Settlement completion

---

## 📌 Current Status

- Integration boundary identified.  
- 402 handshake operational.  
- Settlement flow unresolved.

---

## ✅ What Works

- thirdweb project setup completed
- Client ID and secret key configured
- Next.js App Router app running locally
- MetaMask wallet connection successful
- Connected wallet address and balance display correctly
- Protected API route returns proper `402 Payment Required`
- `PAYMENT-REQUIRED` header is generated
- Client correctly intercepts the 402 response

---

## ⚠️ Where It Breaks

- The 402 response includes an empty `accepts` array
- No valid payment requirements are parsed client-side
- Payment flow does not proceed to completion
- Settlement is never triggered

## ❌ Error observed: 
### "No valid payment requirements found in server 402 response. Payment required"

---

## 🔎 Key Observations

- The 402 negotiation handshake functions correctly.
- The breakdown occurs during payment requirement parsing, preventing the client from initiating settlement.
- This points to a configuration mismatch or environment-specific behavior within a Next.js App Router setup.

---

## ▶️ Running the Project
- Clone the repository
- Run `npm install` to install required packages
- Create a `.env.local` file by copying `.env.example`

- Add your credentials as generated on thirdweb's project dashboard :
    - thirdweb client ID
    - thirdweb secret key
    - server wallet address

- Ensure your test wallet (e.g., MetaMask) is:
    - Connected
    - On Ethereum Sepolia (Chain ID: 11155111)
    - Funded with test ETH

- Run the development server: `npm run dev`
- Open http://localhost:3000 in your browser to view the app.

## 📚 Reference Documentation

Primary implementation references:

- thirdweb x402 Documentation: https://portal.thirdweb.com/x402
- thirdweb React SDK (v5): https://portal.thirdweb.com/react/v5/getting-started

The integration attempt is based on the official setup guides and examples, with additional adaptations required to make the flow work within a Next.js App Router environment.

## 👩‍💻 Author

Priyanka Reddy  
Web3 B2D DevRel Content Writer  


