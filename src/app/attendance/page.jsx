"use client";

import { useMemo, useState } from "react";
import {
  UserCheck,
  Plus,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import StudentLayout from "@/components/student/StudentLayout";
import {
  Panel,
  PageHeader,
  StatCard,
  Pill,
  ProgressBar,
  Pager,
  Field,
  inputCls,
  btnPrimary,
  btnOutline,
} from "@/components/student/ui-kit";
import {
  attendanceSummary,
  attendanceRecords,
  monthlyAttendance,
  dayStatus,
  dayOfWeek,
  isoOf,
  fmtDate,
  MONTHS_FULL,
  SUBJECT_ATTENDANCE,
  INITIAL_LEAVES,
  TODAY_ISO,
  SESSION_START_ISO,
  STUDENT,
} from "@/lib/student-data";

const monthly = monthlyAttendance();
const LOG_PAGE = 6;
const LEAVE_PAGE = 3;

const CELL = {
  present: "bg-[#E8F5E9] text-[#2D6A4F] border-[#C8E6C9]",
  late: "bg-[#FEF5E7] text-[#B45309] border-[#FDE68A]",
  absent: "bg-rose-50 text-rose-700 border-rose-200",
  holiday: "bg-[#EFECE5] text-[#78746B] border-[#E5E0D5]",
  weekend: "bg-transparent text-[#C8C3BA] border-transparent",
  upcoming: "bg-white text-[#9E9A90] border-[#ECE7DE]",
  none: "bg-transparent text-[#C8C3BA] border-transparent",
};

function Ring({ percent }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative w-36 h-36 shrink-0">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#EFECE5" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={percent >= 75 ? "#2D6A4F" : "#F5A623"}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * percent) / 100}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-medium text-[#1F1E1D]">{percent}%</span>
        <span className="text-[10px] text-[#8E8A80]">Overall</span>
      </div>
    </div>
  );
}

export default function AttendancePage() {
  const summary = attendanceSummary();
  const allRecords = attendanceRecords();
  const [cal, setCal] = useState({ y: Number(TODAY_ISO.slice(0, 4)), m: Number(TODAY_ISO.slice(5, 7)) - 1 });
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [logPage, setLogPage] = useState(1);
  const [leavePage, setLeavePage] = useState(1);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [form, setForm] = useState({ type: "Medical", from: TODAY_ISO, to: TODAY_ISO, reason: "" });

  const first = dayOfWeek(isoOf(cal.y, cal.m, 1));
  const daysInMonth = new Date(Date.UTC(cal.y, cal.m + 1, 0)).getUTCDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  // Months between the first marked day and today
  const ym = cal.y * 12 + cal.m;
  const canPrev = ym > Number(SESSION_START_ISO.slice(0, 4)) * 12 + Number(SESSION_START_ISO.slice(5, 7)) - 1;
  const canNext = ym < Number(TODAY_ISO.slice(0, 4)) * 12 + Number(TODAY_ISO.slice(5, 7)) - 1;

  const log = useMemo(
    () => [...allRecords].filter((r) => r.status === "absent" || r.status === "late").reverse(),
    []
  );
  const pagedLog = log.slice((logPage - 1) * LOG_PAGE, logPage * LOG_PAGE);
  const pagedLeaves = leaves.slice((leavePage - 1) * LEAVE_PAGE, leavePage * LEAVE_PAGE);

  const submitLeave = (e) => {
    e.preventDefault();
    if (!form.reason.trim()) return;
    setLeaves((prev) => [
      { id: `lv-${Date.now()}`, ...form, status: "Pending", appliedOn: TODAY_ISO, approver: STUDENT.classTeacher },
      ...prev,
    ]);
    setLeavePage(1);
    setOpen(false);
    setForm({ type: "Medical", from: TODAY_ISO, to: TODAY_ISO, reason: "" });
    setToast("Leave application sent to your class teacher for approval.");
    setTimeout(() => setToast(""), 3500);
  };

  return (
    <StudentLayout>
      <PageHeader
        badge="Attendance Register"
        icon={UserCheck}
        title="My Attendance"
        subtitle="Monthly calendar, subject-wise attendance and leave applications"
        actions={
          <Button onClick={() => setOpen(true)} className={btnPrimary}>
            <Plus size={14} className="text-[#F5A623]" /> Apply for Leave
          </Button>
        }
      />

      {toast && (
        <div className="p-3 bg-[#E8F5E9] text-[#2D6A4F] text-xs rounded-xl border border-[#C8E6C9] flex items-center gap-2">
          <CheckCircle2 size={14} /> {toast}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Overall Attendance" value={`${summary.percent}%`} hint="Minimum required: 75%" icon={ShieldCheck} tone="green" />
        <StatCard label="Days Present" value={summary.present} hint={`of ${summary.total} school days`} icon={CheckCircle2} tone="dark" />
        <StatCard label="Days Absent" value={summary.absent} hint="Medical & personal" icon={AlertCircle} tone="rose" />
        <StatCard label="Late Arrivals" value={summary.late} hint="Counted as present" icon={UserCheck} tone="amber" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Calendar */}
        <Panel className="xl:col-span-2 p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-[#1F1E1D]">
              {MONTHS_FULL[cal.m]} {cal.y}
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                disabled={!canPrev}
                onClick={() => setCal((c) => (c.m === 0 ? { y: c.y - 1, m: 11 } : { ...c, m: c.m - 1 }))}
                className="w-8 h-8 rounded-full border border-[#E0DBD0] bg-white hover:bg-[#F3EFE6] disabled:opacity-40 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                disabled={!canNext}
                onClick={() => setCal((c) => (c.m === 11 ? { y: c.y + 1, m: 0 } : { ...c, m: c.m + 1 }))}
                className="w-8 h-8 rounded-full border border-[#E0DBD0] bg-white hover:bg-[#F3EFE6] disabled:opacity-40 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center mb-1.5">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <span key={d} className="text-[11px] text-[#9E9A90]">
                {d}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((d, i) => {
              if (!d) return <span key={i} />;
              const iso = isoOf(cal.y, cal.m, d);
              const s = dayStatus(iso);
              return (
                <div
                  key={i}
                  title={`${fmtDate(iso)} — ${s.status}${s.note ? ` (${s.note})` : ""}`}
                  className={`h-11 sm:h-14 rounded-xl border flex flex-col items-center justify-center text-xs ${CELL[s.status]} ${
                    iso === TODAY_ISO ? "ring-2 ring-[#1F1E1D]" : ""
                  }`}
                >
                  <span className="font-medium">{d}</span>
                  <span className="hidden sm:block text-[9px] capitalize opacity-80">
                    {["present", "late", "absent"].includes(s.status) ? s.status : s.status === "holiday" ? "Holiday" : ""}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-3 mt-4 text-[11px] text-[#8E8A80]">
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#E8F5E9] border border-[#C8E6C9]" />Present</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#FEF5E7] border border-[#FDE68A]" />Late</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-rose-50 border border-rose-200" />Absent</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#EFECE5] border border-[#E5E0D5]" />Holiday</span>
          </div>
        </Panel>

        {/* Summary */}
        <div className="space-y-4 min-w-0">
          <Panel className="p-5">
            <h3 className="text-sm font-medium text-[#1F1E1D] mb-4">Attendance Overview</h3>
            <div className="flex items-center gap-5">
              <Ring percent={summary.percent} />
              <div className="space-y-2 text-xs min-w-0">
                <p className="flex items-center justify-between gap-6"><span className="text-[#8E8A80]">Working days</span><span className="text-[#1F1E1D]">{summary.total}</span></p>
                <p className="flex items-center justify-between gap-6"><span className="text-[#8E8A80]">Present</span><span className="text-[#2D6A4F]">{summary.present}</span></p>
                <p className="flex items-center justify-between gap-6"><span className="text-[#8E8A80]">Late</span><span className="text-[#B45309]">{summary.late}</span></p>
                <p className="flex items-center justify-between gap-6"><span className="text-[#8E8A80]">Absent</span><span className="text-rose-600">{summary.absent}</span></p>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#2D6A4F] flex items-center gap-2">
              <ShieldCheck size={14} className="shrink-0" /> Eligible for examinations (above 75%)
            </div>
          </Panel>

          <Panel className="p-5">
            <h3 className="text-sm font-medium text-[#1F1E1D] mb-3">Month-wise Attendance</h3>
            <div className="space-y-3">
              {monthly.map((m) => (
                <div key={m.month}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#1F1E1D]">{m.month}</span>
                    <span className="text-[#8E8A80]">
                      {m.present + m.late}/{m.total} days • {m.percent}%
                    </span>
                  </div>
                  <ProgressBar value={m.percent} tone={m.percent >= 90 ? "green" : m.percent >= 75 ? "dark" : "amber"} />
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      {/* Subject-wise */}
      <Panel className="overflow-hidden">
        <div className="px-5 py-4 border-b border-[#ECE7DE] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-[#1F1E1D]">Subject-wise Attendance</h3>
            <p className="text-[11px] text-[#8E8A80]">Lectures attended vs. lectures held this session</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-[#ECE7DE]">
          {SUBJECT_ATTENDANCE.map((s) => {
            const pct = Math.round((s.attended / s.held) * 100);
            const low = pct < 85;
            return (
              <div key={s.subject} className="bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-[#1F1E1D] truncate">{s.subject}</p>
                  <Pill tone={pct >= 90 ? "green" : pct >= 80 ? "amber" : "rose"}>{pct}%</Pill>
                </div>
                <ProgressBar value={pct} tone={pct >= 90 ? "green" : pct >= 80 ? "amber" : "rose"} />
                <p className="text-[11px] text-[#8E8A80] mt-1.5">
                  {s.attended} / {s.held} lectures{low ? " • needs attention" : ""}
                </p>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Absence log */}
        <div className="space-y-0 min-w-0">
          <Panel className="overflow-hidden">
            <div className="px-5 py-4 border-b border-[#ECE7DE]">
              <h3 className="text-sm font-medium text-[#1F1E1D]">Absence & Late Log</h3>
              <p className="text-[11px] text-[#8E8A80]">Recorded by your class teacher</p>
            </div>
            <div className="divide-y divide-[#ECE7DE]">
              {pagedLog.map((r) => (
                <div key={r.date} className="px-5 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[#1F1E1D]">{fmtDate(r.date)}</p>
                    <p className="text-[11px] text-[#8E8A80] truncate">{r.note || "—"}</p>
                  </div>
                  <Pill tone={r.status === "absent" ? "rose" : "amber"} className="capitalize">
                    {r.status}
                  </Pill>
                </div>
              ))}
            </div>
            <Pager embedded page={logPage} pageSize={LOG_PAGE} total={log.length} onChange={setLogPage} noun="entries" />
          </Panel>
        </div>

        {/* Leave requests */}
        <div className="min-w-0">
          <Panel className="overflow-hidden">
            <div className="px-5 py-4 border-b border-[#ECE7DE] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-[#1F1E1D]">My Leave Applications</h3>
                <p className="text-[11px] text-[#8E8A80]">Approved by {STUDENT.classTeacher}</p>
              </div>
              <Button onClick={() => setOpen(true)} className={btnOutline + " h-8"}>
                <Plus size={13} /> New
              </Button>
            </div>
            <div className="divide-y divide-[#ECE7DE]">
              {pagedLeaves.map((l) => (
                <div key={l.id} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <span className="text-xs text-[#1F1E1D]">{l.type} Leave</span>
                    <Pill tone={l.status === "Approved" ? "green" : "amber"}>{l.status}</Pill>
                  </div>
                  <p className="text-[11px] text-[#6E6A60]">
                    {fmtDate(l.from)}
                    {l.to !== l.from ? ` → ${fmtDate(l.to)}` : ""} • {l.reason}
                  </p>
                  <p className="text-[10.5px] text-[#9E9A90] mt-0.5">Applied {fmtDate(l.appliedOn)}</p>
                </div>
              ))}
            </div>
            <Pager embedded page={leavePage} pageSize={LEAVE_PAGE} total={leaves.length} onChange={setLeavePage} noun="applications" />
          </Panel>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-3xl border-[#ECE7DE] bg-white">
          <DialogHeader>
            <DialogTitle className="text-base font-normal text-[#1F1E1D]">Apply for Leave</DialogTitle>
            <DialogDescription className="text-xs text-[#8E8A80]">
              Your application goes to {STUDENT.classTeacher} (Class Teacher) and is visible to your parents.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submitLeave} className="space-y-3">
            <Field label="Leave Type">
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputCls}>
                <option>Medical</option>
                <option>Family Function</option>
                <option>Personal</option>
                <option>Competition / Event</option>
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="From">
                <input type="date" required value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} className={inputCls} />
              </Field>
              <Field label="To">
                <input type="date" required min={form.from} value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} className={inputCls} />
              </Field>
            </div>
            <Field label="Reason">
              <textarea
                required
                rows={3}
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="Briefly explain the reason for leave..."
                className={inputCls + " h-auto py-2 resize-none"}
              />
            </Field>
            <DialogFooter className="pt-1">
              <Button type="button" onClick={() => setOpen(false)} className={btnOutline}>
                Cancel
              </Button>
              <Button type="submit" className={btnPrimary}>
                <Send size={13} className="text-[#F5A623]" /> Submit Application
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </StudentLayout>
  );
}
