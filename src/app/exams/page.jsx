"use client";

import { useEffect, useMemo, useState } from "react";
import { FileCheck2, Download, Calendar, Clock, MapPin, Trophy, TrendingUp, Award, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import StudentLayout from "@/components/student/StudentLayout";
import {
  Panel,
  PageHeader,
  StatCard,
  Pill,
  Chips,
  Pager,
  ProgressBar,
  btnOutline,
} from "@/components/student/ui-kit";
import {
  UPCOMING_EXAMS,
  RESULTS,
  EXAM_SUMMARY,
  STUDENT,
  subjectMeta,
  fmtDate,
  fmtShort,
  daysFromToday,
  gradeOf,
} from "@/lib/student-data";

const PAGE_SIZE = 5;

const GRADE_TONE = { "A+": "green", A: "green", "B+": "amber", B: "amber", C: "sand", D: "rose" };

// Overall percentage across all results (0 when there are none)
const overallMaxOf = (rows) => {
  const max = rows.reduce((s, r) => s + r.max, 0);
  return max ? Math.round((rows.reduce((s, r) => s + r.obtained, 0) / max) * 1000) / 10 : 0;
};

export default function ExamsPage() {
  const [tab, setTab] = useState("schedule");
  const [examFilter, setExamFilter] = useState("all");
  const [page, setPage] = useState(1);

  const results = useMemo(
    () => [...RESULTS].filter((r) => examFilter === "all" || r.exam === examFilter).sort((a, b) => b.date.localeCompare(a.date)),
    [examFilter]
  );
  useEffect(() => setPage(1), [examFilter, tab]);
  const paged = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const totals = (exam) => {
    const rows = RESULTS.filter((r) => r.exam === exam);
    const obtained = rows.reduce((s, r) => s + r.obtained, 0);
    const max = rows.reduce((s, r) => s + r.max, 0);
    return { obtained, max, pct: max ? Math.round((obtained / max) * 1000) / 10 : 0 };
  };

  // Most recent exam that has results
  const latestExam = EXAM_SUMMARY.length ? EXAM_SUMMARY[EXAM_SUMMARY.length - 1].exam : null;
  const latest = totals(latestExam);
  const overallPct = overallMaxOf(RESULTS);
  const overallObtained = RESULTS.reduce((s, r) => s + r.obtained, 0);
  const overallMax = RESULTS.reduce((s, r) => s + r.max, 0);
  const best = [...RESULTS].sort((a, b) => b.obtained / b.max - a.obtained / a.max)[0];
  const next = UPCOMING_EXAMS[0];

  const downloadReport = () => {
    let csv = `Report Card - ${STUDENT.name} (${STUDENT.className}-${STUDENT.section}, Roll ${STUDENT.rollNo})\nExam,Subject,Date,Max Marks,Marks Obtained,Percentage,Grade,Class Average\n`;
    RESULTS.forEach((r) => {
      const pct = Math.round((r.obtained / r.max) * 100);
      csv += `${r.exam},${r.subject},${r.date},${r.max},${r.obtained},${pct}%,${gradeOf(pct)},${r.avg}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Report_Card_${STUDENT.name.replace(/\s+/g, "_")}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <StudentLayout>
      <PageHeader
        badge={`Session ${STUDENT.academicYear}`}
        icon={FileCheck2}
        title="Exams & Results"
        subtitle="Date sheet, hall details, detailed marks and downloadable report card"
        actions={
          <Button onClick={downloadReport} className={btnOutline}>
            <Download size={14} className="text-[#8E8A80]" /> Download Report Card
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Next Exam" value={next ? `${daysFromToday(next.date)} days` : "—"} hint={next ? `${next.subject} • ${fmtShort(next.date)}` : "No exams scheduled"} icon={Calendar} tone="amber" />
        <StatCard label="Latest Result" value={`${latest.pct}%`} hint={latestExam ? `${latestExam} • ${latest.obtained}/${latest.max}` : "No results yet"} icon={TrendingUp} tone="green" />
        <StatCard label="Overall Percentage" value={`${overallPct}%`} hint={overallMax ? `Grade ${gradeOf(overallPct)}` : "No results yet"} icon={Award} tone="dark" />
        <StatCard label="Best Subject" value={best ? best.subject : "—"} hint={best ? `${best.obtained}/${best.max} in ${best.exam}` : "No results yet"} icon={Trophy} />
      </div>

      <Chips
        value={tab}
        onChange={setTab}
        options={[
          { value: "schedule", label: "Upcoming Date Sheet", count: UPCOMING_EXAMS.length },
          { value: "results", label: "Results & Report Card", count: RESULTS.length },
        ]}
      />

      {tab === "schedule" && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <div className="xl:col-span-2 space-y-3 min-w-0">
            {UPCOMING_EXAMS.map((e) => {
              const m = subjectMeta(e.subject);
              const d = daysFromToday(e.date);
              return (
                <Panel key={e.id} className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-all">
                  <div className="w-16 h-16 rounded-2xl shrink-0 flex flex-col items-center justify-center" style={{ background: m.bg, color: m.fg }}>
                    <span className="text-xl font-medium leading-none">{Number(e.date.split("-")[2])}</span>
                    <span className="text-[10px] uppercase mt-1">{fmtShort(e.date).split(" ")[1]}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-sm text-[#1F1E1D]">{e.subject}</h3>
                      <Pill tone="outline">{e.name}</Pill>
                      <Pill tone={d <= 7 ? "amber" : "sand"}>in {d} days</Pill>
                    </div>
                    <p className="text-xs text-[#8E8A80] leading-relaxed line-clamp-2">
                      <BookOpen size={11} className="inline mr-1 -mt-0.5" />
                      {e.syllabus}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] text-[#6E6A60]">
                      <span className="inline-flex items-center gap-1"><Clock size={12} className="text-[#F5A623]" />{e.time}</span>
                      <span className="inline-flex items-center gap-1"><MapPin size={12} className="text-[#8E8A80]" />{e.room}</span>
                      <span>Max {e.maxMarks} marks</span>
                    </div>
                  </div>
                </Panel>
              );
            })}
          </div>

          <div className="space-y-4 min-w-0">
            <Panel className="p-5">
              <h3 className="text-sm font-medium text-[#1F1E1D] mb-3">Exam Day Instructions</h3>
              <ul className="space-y-2.5 text-xs text-[#6E6A60] leading-relaxed list-disc pl-4 marker:text-[#F5A623]">
                <li>Report to the exam hall 20 minutes before the start time.</li>
                <li>Carry your school ID card and printed admit card.</li>
                <li>Only transparent pouches with blue/black pens are allowed.</li>
                <li>Mobile phones and smart watches are strictly prohibited.</li>
                <li>Students with below 75% attendance must meet the class teacher.</li>
              </ul>
            </Panel>
            <Panel className="p-5 bg-[#FEF9EE] border-[#F6E3B8]">
              <p className="text-xs text-[#9A6B0A] font-medium mb-1">Revision classes</p>
              <p className="text-xs text-[#7A6B52] leading-relaxed">
                Mathematics revision classes on 26 and 27 November, 02:00 – 03:30 PM in Room 201 with {STUDENT.classTeacher}.
              </p>
            </Panel>
          </div>
        </div>
      )}

      {tab === "results" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXAM_SUMMARY.map((s) => {
              const t = totals(s.exam);
              return (
                <Panel key={s.exam} className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-sm text-[#1F1E1D]">{s.exam}</h3>
                      <p className="text-[11px] text-[#8E8A80]">Class rank {s.rank} of {STUDENT.classSize}</p>
                    </div>
                    <Pill tone={GRADE_TONE[gradeOf(t.pct)]}>Grade {gradeOf(t.pct)}</Pill>
                  </div>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-2xl font-medium text-[#1F1E1D]">{t.pct}%</span>
                    <span className="text-xs text-[#8E8A80]">{t.obtained} / {t.max} marks</span>
                  </div>
                  <ProgressBar value={t.pct} tone="green" />
                </Panel>
              );
            })}
          </div>

          <div className="space-y-0">
            <Panel className="overflow-hidden">
              <div className="px-5 py-3 border-b border-[#ECE7DE] flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-medium text-[#1F1E1D]">Subject-wise Marks</h3>
                <Chips
                  value={examFilter}
                  onChange={setExamFilter}
                  options={[
                    { value: "all", label: "All" },
                    { value: "Unit Test 1", label: "Unit Test 1" },
                    { value: "Unit Test 2", label: "Unit Test 2" },
                  ]}
                />
              </div>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left text-xs min-w-[640px]">
                  <thead>
                    <tr className="bg-[#F8F6F1] border-b border-[#ECE7DE] text-[#78746B] uppercase tracking-wider">
                      <th className="py-2.5 px-4">Subject</th>
                      <th className="py-2.5 px-4">Exam</th>
                      <th className="py-2.5 px-4">Date</th>
                      <th className="py-2.5 px-4 text-center">Marks</th>
                      <th className="py-2.5 px-4 text-center">Class Avg</th>
                      <th className="py-2.5 px-4 text-center">Highest</th>
                      <th className="py-2.5 px-4 text-right">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE7DE] text-[#1F1E1D]">
                    {paged.map((r) => {
                      const pct = Math.round((r.obtained / r.max) * 100);
                      const m = subjectMeta(r.subject);
                      return (
                        <tr key={r.id} className="hover:bg-[#FAF8F4]">
                          <td className="py-3 px-4">
                            <span className="inline-flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full" style={{ background: m.dot }} />
                              {r.subject}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-[#6E6A60]">{r.exam}</td>
                          <td className="py-3 px-4 text-[#8E8A80]">{fmtDate(r.date)}</td>
                          <td className="py-3 px-4 text-center">
                            <span className="font-medium">{r.obtained}</span>
                            <span className="text-[#8E8A80]"> / {r.max}</span>
                          </td>
                          <td className="py-3 px-4 text-center text-[#8E8A80]">{r.avg}</td>
                          <td className="py-3 px-4 text-center text-[#8E8A80]">{r.highest}</td>
                          <td className="py-3 px-4 text-right">
                            <Pill tone={GRADE_TONE[gradeOf(pct)]}>{gradeOf(pct)} • {pct}%</Pill>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <Pager embedded page={page} pageSize={PAGE_SIZE} total={results.length} onChange={setPage} noun="results" />
            </Panel>
          </div>
        </>
      )}
    </StudentLayout>
  );
}
