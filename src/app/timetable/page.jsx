"use client";

import { useState } from "react";
import { CalendarDays, Printer, MapPin, Clock, GraduationCap, Coffee, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import StudentLayout from "@/components/student/StudentLayout";
import { Panel, PageHeader, Pill, Chips, btnOutline } from "@/components/student/ui-kit";
import {
  PERIODS,
  WEEK,
  WEEKDAYS,
  WEEKDAY_NAMES,
  STUDENT,
  TODAY_ISO,
  DEMO_NOW_MIN,
  subjectMeta,
  dayOfWeek,
  toMin,
  fmtDate,
} from "@/lib/student-data";


export default function TimetablePage() {
  const TODAY_NAME = WEEKDAY_NAMES[dayOfWeek(TODAY_ISO)];
  const [view, setView] = useState("week");

  const options = [
    { value: "week", label: "Full Week" },
    { value: "today", label: `Today (${TODAY_NAME.slice(0, 3)})` },
    ...WEEKDAYS.map((d) => ({ value: d, label: d.slice(0, 3) })),
  ];

  const dayName = view === "today" ? TODAY_NAME : view;
  const dayEntries = WEEKDAYS.includes(dayName)
    ? PERIODS.filter((p) => p.id !== "break" && WEEK[dayName][p.id]).map((p) => ({ ...p, subject: WEEK[dayName][p.id] }))
    : [];

  const periodsPerDay = Object.values(WEEK).reduce((s, d) => s + Object.keys(d).length, 0);

  return (
    <StudentLayout>
      <PageHeader
        badge={`Academic Schedule ${STUDENT.academicYear}`}
        icon={CalendarDays}
        title={`Class Timetable — ${STUDENT.className} ${STUDENT.section}`}
        subtitle="Weekly period schedule with subject teachers and room allocation"
        actions={
          <Button onClick={() => window.print()} className={btnOutline}>
            <Printer size={14} className="text-[#8E8A80]" /> Print Timetable
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-[#ECE7DE]">
        <Chips options={options} value={view} onChange={setView} />
        <span className="text-xs text-[#8E8A80]">
          Total periods: <span className="text-[#1F1E1D] font-medium">{periodsPerDay} / week</span>
        </span>
      </div>

      {view === "week" && (
        <Panel className="overflow-hidden">
          <div className="overflow-x-auto w-full">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="bg-[#FBF9F4] text-[#78746B] text-xs uppercase tracking-wider border-b border-[#ECE7DE]">
                  <th className="py-3 px-4 w-40 border-r border-[#ECE7DE]">Period</th>
                  {WEEKDAYS.map((d) => (
                    <th
                      key={d}
                      className={`py-3 px-3 text-center border-r border-[#ECE7DE] last:border-r-0 ${
                        d === TODAY_NAME ? "bg-[#FEF5E7] text-[#B45309]" : ""
                      }`}
                    >
                      <span className="block font-medium">{d}</span>
                      {d === TODAY_NAME && <span className="text-[10px] tracking-wider">TODAY</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DE] text-xs">
                {PERIODS.map((p) => {
                  if (p.id === "break") {
                    return (
                      <tr key="break" className="bg-[#FEF5E7]/50">
                        <td className="py-2.5 px-4 text-[#B45309] border-r border-[#ECE7DE]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                            {p.label}
                          </span>
                        </td>
                        <td colSpan={6} className="text-center py-2 text-[#B45309]">
                          <Coffee size={12} className="inline mr-1.5" />
                          Recess ({p.start} – {p.end})
                        </td>
                      </tr>
                    );
                  }
                  return (
                    <tr key={p.id} className="hover:bg-[#FBF9F4]/60 transition-colors">
                      <td className="py-3 px-4 border-r border-[#ECE7DE] bg-[#FBF9F4]/60">
                        <p className="text-[#1F1E1D]">{p.label}</p>
                        <p className="text-[11px] text-[#8E8A80] mt-0.5">
                          {p.start} – {p.end}
                        </p>
                      </td>
                      {WEEKDAYS.map((d) => {
                        const subject = WEEK[d][p.id];
                        const isToday = d === TODAY_NAME;
                        if (!subject) {
                          return (
                            <td key={d} className={`p-2.5 text-center border-r border-[#ECE7DE] last:border-r-0 ${isToday ? "bg-[#FEF5E7]/20" : ""}`}>
                              <span className="text-[#C8C3BA]">—</span>
                            </td>
                          );
                        }
                        const m = subjectMeta(subject);
                        return (
                          <td key={d} className={`p-2 border-r border-[#ECE7DE] last:border-r-0 ${isToday ? "bg-[#FEF5E7]/30" : ""}`}>
                            <div className="p-2.5 rounded-xl" style={{ background: m.bg }}>
                              <p className="text-[12px] font-medium leading-snug" style={{ color: m.fg }}>
                                {subject}
                              </p>
                              <p className="text-[10.5px] text-[#6E6A60] mt-0.5 truncate">{m.teacher}</p>
                              <p className="text-[10px] text-[#8E8A80] mt-0.5 flex items-center gap-0.5">
                                <MapPin size={9} /> {m.room}
                              </p>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {view !== "week" && (
        <div>
          <p className="text-xs text-[#8E8A80] mb-3">
            {dayName}
            {dayName === TODAY_NAME ? ` • ${fmtDate(TODAY_ISO)}` : ""} — {dayEntries.length} periods
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {dayEntries.map((e) => {
              const m = subjectMeta(e.subject);
              const live = dayName === TODAY_NAME && DEMO_NOW_MIN >= toMin(e.start) && DEMO_NOW_MIN < toMin(e.end);
              const done = dayName === TODAY_NAME && DEMO_NOW_MIN >= toMin(e.end);
              return (
                <Panel key={e.id} className={`p-5 ${live ? "border-[#1F1E1D]" : ""}`}>
                  <div className="flex items-center justify-between mb-3">
                    <Pill tone="sand">{e.label}</Pill>
                    <span className="text-xs text-[#8E8A80] inline-flex items-center gap-1">
                      <Clock size={13} className="text-[#F5A623]" />
                      {e.start} – {e.end}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-1.5 h-12 rounded-full" style={{ background: m.dot }} />
                    <div className="min-w-0">
                      <h3 className="text-base text-[#1F1E1D] truncate">{e.subject}</h3>
                      <p className="text-xs text-[#8E8A80] truncate">{m.teacher}</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#ECE7DE] flex items-center justify-between text-xs text-[#6E6A60]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={13} className="text-[#8E8A80]" /> {m.room}
                    </span>
                    {live ? <Pill tone="dark">In Progress</Pill> : done ? <Pill tone="green">Completed</Pill> : null}
                  </div>
                </Panel>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        <Panel className="p-4 flex items-start gap-3">
          <GraduationCap size={18} className="text-[#F5A623] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="text-[#1F1E1D]">Class Teacher</p>
            <p className="text-[#8E8A80] mt-0.5">
              {STUDENT.classTeacher} • {STUDENT.room}
            </p>
          </div>
        </Panel>
        <Panel className="p-4 flex items-start gap-3">
          <Clock size={18} className="text-[#2D6A4F] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="text-[#1F1E1D]">Official Period Timings</p>
            <p className="text-[#8E8A80] mt-0.5">Each period is 45 minutes with a 20-minute recess after Period 3.</p>
          </div>
        </Panel>
        <Panel className="p-4 flex items-start gap-3">
          <Info size={18} className="text-[#B45309] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="text-[#1F1E1D]">Saturday Half-Day</p>
            <p className="text-[#8E8A80] mt-0.5">Saturdays have 3 periods and conclude at 10:15 AM.</p>
          </div>
        </Panel>
      </div>
    </StudentLayout>
  );
}
