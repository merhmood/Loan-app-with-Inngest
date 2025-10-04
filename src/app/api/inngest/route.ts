import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { loanApplicationFn } from "@/inngest/functions/loanApplication";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [loanApplicationFn],
});
