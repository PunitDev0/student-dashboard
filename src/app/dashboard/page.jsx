"use client";

import Link from "next/link";
import {
  UserCheck,
  BookOpenCheck,
  FileCheck2,
  Wallet,
  Clock,
  ArrowRight,
  MapPin,
  GraduationCap,
  CheckCircle2,
  TrendingUp,
  Megaphone,
  CalendarDays,
} from "lucide-react";
import StudentLayout from "@/components/student/StudentLayout";
import { Panel, StatCard, Pill, ProgressBar } from "@/components/student/ui-kit";
import {
  STUDENT,
  PERIODS,
  WEEK,
  WEEKDAY_NAMES,
  EVENTS,
  NOTICES,
  RESULTS,
  INITIAL_ASSIGNMENTS,
  INITIAL_FEES,
  UPCOMING_EXAMS,
  TODAY_ISO,
  DEMO_NOW_MIN,
  subjectMeta,
  attendanceSummary,
  attendanceRecords,
  dayOfWeek,
  daysFromToday,
  toMin,
  fmtDate,
  fmtShort,
  inr,
  isoOf,
  MONTHS_FULL,
} from "@/lib/student-data";


function MiniCalendar() {
  const year = Number(TODAY_ISO.slice(0, 4));
  const month = Number(TODAY_ISO.slice(5, 7)) - 1;
  const first = dayOfWeek(isoOf(year, month, 1));
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const eventDates = new Set(EVENTS.map((e) => e.date));
  const todayDay = Number(TODAY_ISO.split("-")[2]);

  return (
    <Panel className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-[#1F1E1D]">
          {MONTHS_FULL[month]} {year}
        </h3>
        <Link href="/timetable" className="text-[11px] text-[#B45309] hover:underline">
          Timetable
        </Link>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i} className="text-[10px] text-[#9E9A90]">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const iso = isoOf(year, month, d);
          const isToday = d === todayDay;
          const hasEvent = eventDates.has(iso);
          return (
            <span
              key={i}
              className={`relative mx-auto w-7 h-7 rounded-full text-[11px] flex items-center justify-center ${
                isToday ? "bg-[#F5A623] text-[#1F1E1D] font-semibold" : "text-[#6E6A60] hover:bg-[#F3EFE6]"
              }`}
            >
              {d}
              {hasEvent && !isToday && <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#1F1E1D]" />}
            </span>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t border-[#ECE7DE] space-y-2">
        {EVENTS.slice(0, 3).map((e) => (
          <div key={e.title} className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#EFECE5] text-[#1F1E1D] flex flex-col items-center justify-center leading-none shrink-0">
              <span className="text-[11px] font-semibold">{Number(e.date.split("-")[2])}</span>
              <span className="text-[8px] uppercase text-[#8E8A80]">{fmtShort(e.date).split(" ")[1]}</span>
            </span>
            <div className="min-w-0">
              <p className="text-xs text-[#1F1E1D] truncate">{e.title}</p>
              <p className="text-[11px] text-[#8E8A80]">{e.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default function DashboardPage() {
  const att = attendanceSummary();
  const todayName = WEEKDAY_NAMES[dayOfWeek(TODAY_ISO)];
  const rows = PERIODS.map((p) => ({
    ...p,
    startMin: toMin(p.start),
    endMin: toMin(p.end),
    subject: p.id === "break" ? null : WEEK[todayName]?.[p.id],
  })).filter((r) => r.id === "break" || r.subject);
  const current = rows.find((r) => r.id !== "break" && DEMO_NOW_MIN >= r.startMin && DEMO_NOW_MIN < r.endMin);
  const classesToday = rows.filter((r) => r.id !== "break").length;

  const openTasks = INITIAL_ASSIGNMENTS.filter((a) => a.status === "pending" || a.status === "overdue").sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate)
  );
  const overdue = openTasks.filter((a) => a.status === "overdue").length;
  const feeDue = INITIAL_FEES.filter((f) => f.status !== "Paid").reduce((s, f) => s + f.amount, 0);
  const lastRecords = attendanceRecords().slice(-14);
  const latestExam = RESULTS.filter((r) => r.exam === "Unit Test 2");

  return (
    <StudentLayout>
      {/* Hero */}
      <Panel className="p-5 sm:p-7 rounded-3xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFECE5] text-xs text-[#6E6A60]">
              <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
              Academic Session {STUDENT.academicYear} • {STUDENT.className} – Section {STUDENT.section}
            </div>
            <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1F1E1D]">Hello, {STUDENT.firstName} 👋</h1>
            <p className="text-xs sm:text-sm text-[#8A857B] leading-relaxed max-w-2xl">
              You have <span className="font-medium text-[#1F1E1D]">{classesToday} classes</span> today.{" "}
              {current ? (
                <>
                  <span className="font-medium text-[#1F1E1D]">{WEEK[todayName][current.id]}</span> is in progress with{" "}
                  {subjectMeta(WEEK[todayName][current.id]).teacher}.
                </>
              ) : (
                "Enjoy your day!"
              )}{" "}
              {UPCOMING_EXAMS.length > 0 && `Next exam (${UPCOMING_EXAMS[0].subject}) in ${daysFromToday(UPCOMING_EXAMS[0].date)} days — keep revising.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/timetable"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#EFECE5] hover:bg-[#E7E2D8] text-xs text-[#1F1E1D]"
            >
              <CalendarDays size={14} /> View Timetable
            </Link>
            <Link
              href="/assignments"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#1F1E1D] hover:bg-[#33312E] text-xs text-white"
            >
              <BookOpenCheck size={14} className="text-[#F5A623]" /> My Assignments
            </Link>
          </div>
        </div>

        {current && (
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#FBF9F4] border border-[#ECE7DE]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#1F1E1D] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#F5A623]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <Pill tone="amber">Live • {current.label}</Pill>
                  <span className="text-[11px] text-[#8E8A80]">
                    {current.start} – {current.end}
                  </span>
                </div>
                <p className="text-sm text-[#1F1E1D] truncate">
                  {WEEK[todayName][current.id]} — {subjectMeta(WEEK[todayName][current.id]).teacher}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#6E6A60]">
              <MapPin size={13} className="text-[#8E8A80]" /> {subjectMeta(WEEK[todayName][current.id]).room}
            </span>
          </div>
        )}
      </Panel>

      {/* Stat strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Attendance" value={`${att.percent}%`} hint={`${att.present + att.late} of ${att.total} school days`} icon={UserCheck} tone="green" />
        <StatCard label="Pending Assignments" value={openTasks.length} hint={overdue ? `${overdue} overdue` : "All on track"} icon={BookOpenCheck} tone="amber" />
        <StatCard label="Overall CGPA" value={STUDENT.cgpa} hint={`Class rank ${STUDENT.rank} of ${STUDENT.classSize}`} icon={TrendingUp} tone="dark" />
        <StatCard label="Fees Due" value={inr(feeDue)} hint="Next due 25 Nov 2026" icon={Wallet} tone="rose" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left column */}
        <div className="xl:col-span-2 space-y-4 min-w-0">
          <Panel className="p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-medium text-[#1F1E1D]">Today&apos;s Schedule</h3>
                <p className="text-[11px] text-[#8E8A80]">
                  {todayName}, {fmtDate(TODAY_ISO)} • {classesToday} periods
                </p>
              </div>
              <Link href="/timetable" className="text-xs text-[#B45309] hover:underline inline-flex items-center gap-1">
                Full timetable <ArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-2">
              {rows.map((r) => {
                const done = DEMO_NOW_MIN >= r.endMin;
                const live = DEMO_NOW_MIN >= r.startMin && DEMO_NOW_MIN < r.endMin;
                if (r.id === "break") {
                  return (
                    <div key="break" className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#FEF5E7]/60 text-xs text-[#B45309]">
                      <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                      {r.label} • {r.start} – {r.end}
                    </div>
                  );
                }
                const meta = subjectMeta(r.subject);
                return (
                  <div
                    key={r.id}
                    className={`flex items-center gap-3 p-3 rounded-2xl border transition-all ${
                      live ? "border-[#1F1E1D] bg-[#FBF9F4]" : "border-[#ECE7DE] bg-white"
                    } ${done ? "opacity-70" : ""}`}
                  >
                    <div className="w-24 shrink-0 text-[11px] text-[#8E8A80] leading-tight">
                      <p className="text-[#1F1E1D] text-xs">{r.label}</p>
                      {r.start}
                    </div>
                    <span className="w-1 self-stretch rounded-full" style={{ background: meta.dot }} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-[#1F1E1D] truncate">{r.subject}</p>
                      <p className="text-[11px] text-[#8E8A80] truncate">
                        {meta.teacher} • {meta.room}
                      </p>
                    </div>
                    {done ? (
                      <Pill tone="green">
                        <CheckCircle2 size={11} /> Done
                      </Pill>
                    ) : live ? (
                      <Pill tone="dark">In Progress</Pill>
                    ) : (
                      <Pill tone="outline">Upcoming</Pill>
                    )}
                  </div>
                );
              })}
            </div>
          </Panel>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Panel className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-[#1F1E1D]">Assignments Due</h3>
                <Link href="/assignments" className="text-xs text-[#B45309] hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-2.5">
                {openTasks.slice(0, 4).map((a) => {
                  const d = daysFromToday(a.dueDate);
                  const tone = a.status === "overdue" ? "rose" : d <= 2 ? "amber" : "sand";
                  const label = a.status === "overdue" ? "Overdue" : d === 0 ? "Due today" : `${d}d left`;
                  return (
                    <div key={a.id} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ background: subjectMeta(a.subject).dot }} />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#1F1E1D] truncate">{a.title}</p>
                        <p className="text-[11px] text-[#8E8A80]">
                          {a.subject} • {fmtShort(a.dueDate)}
                        </p>
                      </div>
                      <Pill tone={tone}>{label}</Pill>
                    </div>
                  );
                })}
              </div>
            </Panel>

            <Panel className="p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-[#1F1E1D]">Latest Unit Test Scores</h3>
                <Link href="/progress" className="text-xs text-[#B45309] hover:underline">
                  Progress
                </Link>
              </div>
              <div className="space-y-3">
                {latestExam.slice(0, 5).map((r) => {
                  const pct = Math.round((r.obtained / r.max) * 100);
                  return (
                    <div key={r.id}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-[#1F1E1D]">{r.subject}</span>
                        <span className="text-[#6E6A60]">
                          {r.obtained}/{r.max} • {pct}%
                        </span>
                      </div>
                      <ProgressBar value={pct} tone={pct >= 85 ? "green" : pct >= 70 ? "dark" : "amber"} />
                    </div>
                  );
                })}
              </div>
            </Panel>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-4 min-w-0">
          <MiniCalendar />

          <Panel className="p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[#1F1E1D]">Upcoming Exams</h3>
              <Link href="/exams" className="text-xs text-[#B45309] hover:underline">
                Date sheet
              </Link>
            </div>
            <div className="space-y-2.5">
              {UPCOMING_EXAMS.slice(0, 3).map((e) => (
                <div key={e.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FBF9F4] border border-[#ECE7DE]">
                  <FileCheck2 size={16} className="text-[#F5A623] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#1F1E1D] truncate">{e.subject}</p>
                    <p className="text-[11px] text-[#8E8A80]">
                      {fmtShort(e.date)} • {e.time.split(" – ")[0]}
                    </p>
                  </div>
                  <Pill tone="amber">{daysFromToday(e.date)}d</Pill>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[#1F1E1D]">Last 14 School Days</h3>
              <Link href="/attendance" className="text-xs text-[#B45309] hover:underline">
                Details
              </Link>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {lastRecords.map((r) => (
                <span
                  key={r.date}
                  title={`${fmtDate(r.date)} – ${r.status}${r.note ? ` (${r.note})` : ""}`}
                  className={`w-6 h-6 rounded-lg ${
                    r.status === "present"
                      ? "bg-[#2D6A4F]"
                      : r.status === "late"
                      ? "bg-[#F5A623]"
                      : r.status === "absent"
                      ? "bg-rose-500"
                      : "bg-[#E0DBD0]"
                  }`}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-3 text-[11px] text-[#8E8A80]">
              <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#2D6A4F]" />Present</span>
              <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#F5A623]" />Late</span>
              <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" />Absent</span>
              <span className="inline-flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#E0DBD0]" />Holiday</span>
            </div>
          </Panel>

          <Panel className="p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-[#1F1E1D]">Latest Notices</h3>
              <Link href="/communication" className="text-xs text-[#B45309] hover:underline">
                All notices
              </Link>
            </div>
            <div className="space-y-3">
              {NOTICES.slice(0, 3).map((n) => (
                <div key={n.id} className="flex items-start gap-2.5">
                  <Megaphone size={15} className="text-[#F5A623] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#1F1E1D] line-clamp-2">{n.title}</p>
                    <p className="text-[11px] text-[#8E8A80] mt-0.5">
                      {n.from} • {fmtShort(n.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </StudentLayout>
  );
}
