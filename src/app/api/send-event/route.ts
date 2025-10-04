import { NextResponse } from "next/server";
import { inngest } from "../../../inngest/client";

export async function POST(request: Request) {
  const body = await request.json();

  const response = await inngest.send({
    name: "app/loan.submitted",
    data: { userId: body.userId },
  });

  console.log("Event sent:", response);

  return NextResponse.json({ status: "ok" });
}
