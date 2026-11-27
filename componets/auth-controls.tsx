"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type User = {
  name: string;
};

export default function AuthControls() {
  const [user, setUser] = useState<User | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;

    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) return null;
        if (!response.ok) throw new Error("Status akun gagal dimuat.");
        const result = (await response.json()) as { user: User };
        return result.user;
      })
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setError("Status akun tidak dapat dimuat.");
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        setError("Tidak dapat keluar. Silakan coba lagi.");
        return;
      }

      setUser(null);
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex items-center gap-3">
      {error && <span role="status" className="text-xs text-amber-200">{error}</span>}
      {!loaded ? (
        <span className="px-4 py-2 text-sm text-white/70">Memuat...</span>
      ) : user ? (
        <>
          <span className="max-w-32 truncate text-sm" title={user.name}>{user.name}</span>
          <button
            type="button"
            onClick={logout}
            disabled={submitting}
            className="rounded-md bg-[#673000] px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-500 disabled:opacity-70"
          >
            {submitting ? "Keluar..." : "Keluar"}
          </button>
        </>
      ) : (
        <Link
          href="/login"
          className="rounded-md bg-[#673000] px-4 py-2 text-sm font-medium text-white transition hover:bg-amber-500"
        >
          Masuk
        </Link>
      )}
    </div>
  );
}
