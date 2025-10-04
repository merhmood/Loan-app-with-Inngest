"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4000?userId=125485");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setStatus(data.decision); // "approved" or "rejected"
    };

    return () => ws.close();
  }, []);

  const sendEvent = async () => {
    await fetch("/api/send-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: 125485 }),
    });
    alert("Event sent!");
  };
  return (
    <main className="p-8">
      <h1 className="text-xl">Loan Application workflow with Inngest</h1>
      <button onClick={sendEvent} className="border-2 p-2 rounded-md">
        Apply for Loan
      </button>
    </main>
  );
}
