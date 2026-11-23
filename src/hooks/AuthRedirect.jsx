"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AuthRedirect() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("studentToken");
      // Auto-set demo credentials if none exist so dashboard is viewable directly
      if (!token) {
        localStorage.setItem("studentToken", "demo-student-token");
        localStorage.setItem(
          "studentData",
          JSON.stringify({ name: "Aarav Sharma", rollNo: "02", grade: "10-A", demo: true })
        );
      }
    }
  }, [router, pathname]);

  return null;
}
