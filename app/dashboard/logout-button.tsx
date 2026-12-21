"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Unable to log out.");
      }
      router.replace("/login");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to log out.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end">
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        className="rounded-lg bg-[#d2a879] px-5 py-2 font-semibold text-[#20251f] transition hover:bg-[#e5bd95] disabled:opacity-60"
      >
        {loading ? "Signing out..." : "Log Out"}
      </button>
      {error && <span role="alert" className="mt-1 text-xs text-red-200">{error}</span>}
    </div>
  );
}
