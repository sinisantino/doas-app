"use client";
import { useState } from "react";
export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    setMsg(res.ok ? "Account created! You can sign in." : data.error || "Error");
  }
  return (
    <main className="grid place-items-center min-h-[80vh] p-4">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 bg-white/90 p-6 rounded-2xl shadow">
        <h1 className="text-2xl font-bold">Create account</h1>
        <input className="w-full border rounded-xl px-3 py-2" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full border rounded-xl px-3 py-2" type="password" placeholder="At least 8 characters" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="w-full bg-indigo-600 text-white rounded-xl px-3 py-2">Create account</button>
        {msg && <p className="text-sm">{msg}</p>}
      </form>
    </main>
  );
}
