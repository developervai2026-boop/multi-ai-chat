"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [provider, setProvider] = useState("openai");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        provider,
        message,
      }),
    });

    const data = await res.json();

    setResponse(data.reply);
    setLoading(false);
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#000",
      color: "#fff",
      padding: "40px"
    }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
          Multi AI Chat App
        </h1>

        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px"
          }}
        >
          <option value="openai">OpenAI</option>
          <option value="gemini">Gemini</option>
          <option value="claude">Claude</option>
        </select>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          style={{
            width: "100%",
            height: "180px",
            padding: "15px"
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginTop: "20px",
            padding: "12px 30px",
            cursor: "pointer"
          }}
        >
          {loading ? "Loading..." : "Send"}
        </button>

        <div style={{
          marginTop: "30px",
          padding: "20px",
          background: "#111"
        }}>
          <h2>AI Response</h2>
          <p>{response}</p>
        </div>
      </div>
    </main>
  );
}
