//src/app/api/premium/route.ts

export const runtime = "nodejs";

import { createThirdwebClient } from "thirdweb";
import { facilitator, settlePayment } from "thirdweb/x402";
import { defineChain } from "thirdweb/chains";

// Create a thirdweb client using secret key for server operations
const client = createThirdwebClient({ secretKey: process.env.THIRDWEB_SECRET_KEY! });

// Define server wallet address
const SERVER_WALLET = process.env.SERVER_WALLET_ADDRESS!;


// Setup x402 facilitator to handle payment negotiation
const thirdwebX402Facilitator = facilitator({
  client,
  serverWalletAddress: SERVER_WALLET,
});

// GET handler for premium content
export async function GET(request: Request) {
  const runtimeUrl = new URL(request.url).toString();
  console.log("RESOURCE URL:", runtimeUrl);

  // Read any payment signature sent by client
  const paymentData =
    request.headers.get("PAYMENT-SIGNATURE") ||
    request.headers.get("X-PAYMENT");

  // Attempt to settle payment using x402
    const result = await settlePayment({
    resourceUrl: runtimeUrl,
    //resourceUrl: "http://localhost:3000/api/premium",
    method: "GET",
    paymentData,
    payTo: SERVER_WALLET,
    network: defineChain(11155111), //Sepolia ETH
    price: "0.01",
    facilitator: thirdwebX402Facilitator,
  });

  console.log("SETTLE RESULT:", result);

  // Return premium content if payment successful
  if (result.status === 200) {
    return Response.json({ data: "premium content" });
  } else {
    return Response.json(result.responseBody, {
      status: result.status,
      headers: result.responseHeaders,
    });
  }
}
