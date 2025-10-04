// src/inngest/functions/loanApplication.ts
import { inngest } from "../client";

// Simulated helper functions (you'd normally call real services/APIs)
async function verifyKYC(userId: string) {
  console.log(`Verifying KYC for user ${userId}...`);
  return { status: "verified" }; // simulate success
}

async function detectFraud(userId: string) {
  console.log(`Running fraud detection for user ${userId}...`);
  return { risk: "low" }; // simulate low risk
}

async function decideLoan(kyc: any, fraud: any) {
  console.log("Deciding loan status...");
  if (kyc.status === "verified" && fraud.risk === "low") {
    return "approved";
  }
  return "rejected";
}

async function notifyUser(userId: string, decision: string) {
  console.log(`Notifying user ${userId}: Loan ${decision}`);
  return true;
}

async function updateDatabase(userId: string, decision: string) {
  console.log(`Updating DB for user ${userId} with loan: ${decision}`);
  return true;
}

// Main loan application workflow function
export const loanApplicationFn = inngest.createFunction(
  { id: "loan-application" }, // function metadata
  { event: "app/loan.submitted" }, // trigger event
  async ({ event, step }) => {
    const userId = event.data.userId;

    // Step 1: Verify KYC
    const kyc = await step.run("verify-kyc", () => verifyKYC(userId));

    // Step 2: Fraud Detection
    const fraud = await step.run("fraud-detection", () => detectFraud(userId));

    // Step 3: Loan Decision
    const decision = await step.run("loan-decision", () =>
      decideLoan(kyc, fraud)
    );

    // Step 4: Notify User
    await step.run("notify-user", () => notifyUser(userId, decision));

    // Step 5: Update Database
    await step.run("update-db", () => updateDatabase(userId, decision));

    return { message: `Loan ${decision} for user ${userId}` };
  }
);
