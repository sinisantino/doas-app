"use client";
import React, { useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

function ScrollProgress() {
  const [progress, setProgress] = React.useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-1.5 bg-gray-200 z-40">
      <div className="h-full bg-indigo-600" style={{ width: `${progress}%` }} />
    </div>
  );
}

export default function AppPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (status === "unauthenticated") router.replace("/login");
  }, [status, router]);
  if (status !== "authenticated") return null;

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-indigo-50">
      <ScrollProgress />
      <header className="sticky top-0 bg-white/80 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Signed in as</p>
            <p className="text-sm font-semibold">{session.user?.email}</p>
          </div>
          <button className="px-4 py-2 rounded-xl border" onClick={() => signOut({ callbackUrl: "/login" })}>Log out</button>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-4 py-10 space-y-12">
        {[...Array(6)].map((_, i) => (
          <section key={i}>
            <h2 className="text-2xl font-bold mb-3">Chapter {i + 1}</h2>
            <p className="text-gray-700 leading-7">{"filler contents for book ".repeat(120)}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
