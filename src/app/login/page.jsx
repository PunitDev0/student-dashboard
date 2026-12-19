"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { Eye, EyeOff, Lock, User, GraduationCap, Sparkles, ArrowRight } from "lucide-react"

export default function StudentLoginPage() {
  const [studentId, setStudentId] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "https://student.mojogroup.online/").replace(/\/+$/, "")
      const { data } = await axios.post(
        `${apiUrl}/api/students/portal/login`,
        { studentId, password },
        { headers: { "Content-Type": "application/json" } }
      )
      localStorage.setItem("studentToken", data.token)
      localStorage.setItem("studentData", JSON.stringify(data.student))
      router.push("/dashboard")
    } catch (err) {
      const message =
        err.response?.data?.message || "Invalid Student ID or Password. Please try again."
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  // Demo access while the backend API is disconnected
  const enterDemo = () => {
    localStorage.setItem("studentToken", "demo-student-token")
    localStorage.setItem("studentData", JSON.stringify({ name: "Aarav Sharma", demo: true }))
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-[#F6F4EE] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-3xl overflow-hidden border border-[#ECE7DE] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
        {/* Form side */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-11 h-11 rounded-2xl bg-[#1F1E1D] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#1F1E1D]">School ERP</p>
              <p className="text-[11px] text-[#B45309]">Student Portal</p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#FEF5E7] text-[#B45309] border border-[#FDE68A] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" /> Welcome back
          </span>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1F1E1D]">Sign in to your dashboard</h1>
          <p className="text-sm text-[#8E8A80] mt-1.5 mb-6">
            Check your timetable, attendance, assignments, results and fees in one place.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs text-[#6E6A60] mb-1.5 block">Student ID</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8A80]" />
                <input
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="e.g. ADM-2021-0142"
                  required
                  className="w-full h-11 pl-10 pr-3 rounded-xl border border-[#E0DBD0] bg-[#FBF9F4] text-sm text-[#1F1E1D] outline-none focus:border-[#1F1E1D] focus:ring-2 focus:ring-[#1F1E1D]/10 placeholder:text-[#9E9A90]"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-[#6E6A60] mb-1.5 block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8A80]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full h-11 pl-10 pr-11 rounded-xl border border-[#E0DBD0] bg-[#FBF9F4] text-sm text-[#1F1E1D] outline-none focus:border-[#1F1E1D] focus:ring-2 focus:ring-[#1F1E1D]/10 placeholder:text-[#9E9A90]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8E8A80] hover:text-[#1F1E1D] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-xs text-rose-700 bg-rose-50 p-2.5 rounded-xl border border-rose-200">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-full bg-[#1F1E1D] hover:bg-[#33312E] text-white text-sm font-normal transition-all disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight className="w-4 h-4 text-[#F5A623]" />}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <span className="h-px flex-1 bg-[#ECE7DE]" />
            <span className="text-[11px] text-[#9E9A90]">or</span>
            <span className="h-px flex-1 bg-[#ECE7DE]" />
          </div>

          <button
            type="button"
            onClick={enterDemo}
            className="w-full h-11 rounded-full border border-[#E0DBD0] bg-white hover:bg-[#F3EFE6] text-sm text-[#1F1E1D] transition-all cursor-pointer"
          >
            Explore with Demo Student
          </button>
          <p className="text-[11px] text-[#9E9A90] text-center mt-3">
            Forgot your password? Contact the school office.
          </p>
        </div>

        {/* Illustration side */}
        <div className="hidden lg:flex flex-col items-center justify-center bg-[#FBF9F4] border-l border-[#ECE7DE] p-10 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/login-3d-character.png" alt="Student portal illustration" className="w-full max-w-xs object-contain mb-6" />
          <h2 className="text-lg font-medium text-[#1F1E1D]">Everything for your school day</h2>
          <p className="text-xs text-[#8E8A80] mt-1.5 max-w-xs leading-relaxed">
            Timetable, attendance, assignments, exam results, fee payments and teacher messages — always at your fingertips.
          </p>
        </div>
      </div>
    </div>
  )
}
