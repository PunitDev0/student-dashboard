"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { applyOverview } from "@/lib/student-data";

const API = (process.env.NEXT_PUBLIC_API_URL || "https://student.mojogroup.online/").replace(/\/+$/, "");
const DEMO_TOKEN = "demo-student-token";

// Loads the logged-in student's data from the backend before any page renders.
// Demo access (and the login page) render immediately with the built-in demo data.
export default function StudentDataGate({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [state, setState] = useState("checking"); // checking | ready | error
  const [error, setError] = useState("");

  useEffect(() => {
    if (pathname === "/login") return;
    const token = localStorage.getItem("studentToken");
    if (!token || token === DEMO_TOKEN) {
      setState("ready");
      return;
    }
    if (state === "ready") return;

    let cancelled = false;
    fetch(`${API}/api/students/portal/overview`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem("studentToken");
          localStorage.removeItem("studentData");
          router.replace("/login");
          return;
        }
        if (!res.ok || !body.success) throw new Error(body.message || `Request failed (${res.status})`);
        if (cancelled) return;
        applyOverview(body.data);
        setState("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || "Could not load your data");
        setState("error");
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (pathname === "/login" || state === "ready") return children;

  return (
    <div className="min-h-screen bg-[#F6F4EE] flex items-center justify-center p-6">
      <div className="text-center">
        {state === "error" ? (
          <>
            <p className="text-sm text-[#B4452A] mb-3">{error}</p>
            <button
              className="text-xs px-4 py-2 rounded-xl bg-[#1F1E1D] text-white"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </>
        ) : (
          <>
            <div className="w-8 h-8 mx-auto mb-3 rounded-full border-2 border-[#ECE7DE] border-t-[#F5A623] animate-spin" />
            <p className="text-sm text-[#8E8A80]">Loading your dashboard…</p>
          </>
        )}
      </div>
    </div>
  );
}
