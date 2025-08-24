"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    const res = await signIn("credentials", { redirect: true, callbackUrl: "/dashboard", email, password });
    if ((res as any)?.error) setErr("Invalid email or password");
  }
  return (
    <main className="grid place-items-center min-h-[80vh] p-4">
      <form onSubmit={submit} className="w-full max-w-md space-y-4 bg-white/90 p-6 rounded-2xl shadow">
        <h1 className="text-2xl font-bold">Sign in</h1>
        <input className="w-full border rounded-xl px-3 py-2" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="w-full border rounded-xl px-3 py-2" type="password" placeholder="••••••••" value={password} onChange={(e)=>setPassword(e.target.value)} />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button className="w-full bg-indigo-600 text-white rounded-xl px-3 py-2">Sign in</button>
        <p className="text-sm">No account? <Link className="text-indigo-600" href="/signup">Create one</Link></p>
      </form>
    </main>
  );
}
