"use client";

import { useEffect, useMemo, useState } from "react";
import { TrendingUp, TrendingDown, Award, Target, Trophy, Minus } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import StudentLayout from "@/components/student/StudentLayout";
import { Panel, PageHeader, StatCard, Pill, ProgressBar } from "@/components/student/ui-kit";
import { RESULTS, PERFORMANCE_TREND, STUDENT, subjectMeta, gradeOf } from "@/lib/student-data";

const pct = (o, m) => Math.round((o / m) * 100);

export default function ProgressPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const subjects = useMemo(() => {
    const names = [...new Set(RESULTS.map((r) => r.subject))];
    return names.map((name) => {
      const rows = RESULTS.filter((r) => r.subject === name).sort((a, b) => a.date.localeCompare(b.date));
      const ut1 = rows[0];
      const ut2 = rows[rows.length - 1];
      const avg = Math.round(rows.reduce((s, r) => s + pct(r.obtained, r.max), 0) / rows.length);
      const classAvg = Math.round(rows.reduce((s, r) => s + pct(r.avg, r.max), 0) / rows.length);
      return {
        subject: name,
        You: avg,
        Class: classAvg,
        change: pct(ut2.obtained, ut2.max) - pct(ut1.obtained, ut1.max),
        latest: pct(ut2.obtained, ut2.max),
      };
    });
  }, []);

  // No published results yet -> show zeros instead of NaN
  const overall = subjects.length ? Math.round(subjects.reduce((s, x) => s + x.You, 0) / subjects.length) : 0;
  const classOverall = subjects.length ? Math.round(subjects.reduce((s, x) => s + x.Class, 0) / subjects.length) : 0;
  const sorted = [...subjects].sort((a, b) => b.You - a.You);
  const strengths = sorted.slice(0, 2);
  const focus = sorted.slice(-2).reverse();
  const target = 92;

  return (
    <StudentLayout>
      <PageHeader
        badge="Academic Insights"
        icon={TrendingUp}
        title="Progress Report"
        subtitle="Performance trends, subject strengths and personal goals for the session"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Overall Score" value={`${overall}%`} hint={`Grade ${gradeOf(overall)}`} icon={Award} tone="dark" />
        <StatCard label="vs Class Average" value={`+${overall - classOverall}%`} hint={`Class average ${classOverall}%`} icon={TrendingUp} tone="green" />
        <StatCard label="Class Rank" value={`#${STUDENT.rank}`} hint={`of ${STUDENT.classSize} students`} icon={Trophy} tone="amber" />
        <StatCard label="Target Score" value={`${target}%`} hint={`${target - overall}% to go`} icon={Target} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Panel className="p-5">
          <h3 className="text-sm font-medium text-[#1F1E1D]">Performance Trend</h3>
          <p className="text-[11px] text-[#8E8A80] mb-4">Your percentage vs class average across examinations</p>
          <div className="h-64 w-full min-w-0">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={PERFORMANCE_TREND} margin={{ top: 5, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE7DE" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#8E8A80" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 10, fill: "#8E8A80" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #ECE7DE", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="percent" name="You" stroke="#1F1E1D" strokeWidth={2.5} dot={{ r: 4, fill: "#F5A623", stroke: "#1F1E1D" }} />
                  <Line type="monotone" dataKey="avg" name="Class Avg" stroke="#F5A623" strokeWidth={2} strokeDasharray="5 4" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </Panel>

        <Panel className="p-5">
          <h3 className="text-sm font-medium text-[#1F1E1D]">Subject-wise Comparison</h3>
          <p className="text-[11px] text-[#8E8A80] mb-4">Average percentage in unit tests vs class average</p>
          <div className="h-64 w-full min-w-0">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjects} margin={{ top: 5, right: 12, left: -18, bottom: 0 }} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ECE7DE" vertical={false} />
                  <XAxis dataKey="subject" tick={{ fontSize: 9, fill: "#8E8A80" }} axisLine={false} tickLine={false} interval={0} tickFormatter={(v) => v.split(" ")[0]} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#8E8A80" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #ECE7DE", fontSize: 12 }} cursor={{ fill: "#F8F6F1" }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="You" fill="#1F1E1D" radius={[6, 6, 0, 0]} maxBarSize={22} />
                  <Bar dataKey="Class" fill="#F5A623" radius={[6, 6, 0, 0]} maxBarSize={22} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Panel className="xl:col-span-2 p-5">
          <h3 className="text-sm font-medium text-[#1F1E1D] mb-4">Subject Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
            {subjects.map((s) => {
              const m = subjectMeta(s.subject);
              return (
                <div key={s.subject}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-flex items-center gap-2 text-xs text-[#1F1E1D]">
                      <span className="w-2 h-2 rounded-full" style={{ background: m.dot }} />
                      {s.subject}
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs">
                      {s.change > 0 ? (
                        <span className="inline-flex items-center gap-0.5 text-[#2D6A4F]"><TrendingUp size={12} />+{s.change}%</span>
                      ) : s.change < 0 ? (
                        <span className="inline-flex items-center gap-0.5 text-rose-600"><TrendingDown size={12} />{s.change}%</span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-[#8E8A80]"><Minus size={12} />0%</span>
                      )}
                      <Pill tone={s.You >= 85 ? "green" : s.You >= 70 ? "amber" : "rose"}>{gradeOf(s.You)} • {s.You}%</Pill>
                    </span>
                  </div>
                  <ProgressBar value={s.You} tone={s.You >= 85 ? "green" : s.You >= 70 ? "dark" : "amber"} />
                  <p className="text-[11px] text-[#8E8A80] mt-1">Class average {s.Class}%</p>
                </div>
              );
            })}
          </div>
        </Panel>

        <div className="space-y-4 min-w-0">
          <Panel className="p-5">
            <h3 className="text-sm font-medium text-[#1F1E1D] mb-3">Strengths</h3>
            <div className="space-y-2">
              {strengths.map((s) => (
                <div key={s.subject} className="flex items-center justify-between p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs">
                  <span className="text-[#1F1E1D]">{s.subject}</span>
                  <span className="text-[#2D6A4F] font-medium">{s.You}%</span>
                </div>
              ))}
            </div>
            <h3 className="text-sm font-medium text-[#1F1E1D] mt-5 mb-3">Needs Focus</h3>
            <div className="space-y-2">
              {focus.map((s) => (
                <div key={s.subject} className="flex items-center justify-between p-3 rounded-xl bg-[#FEF5E7] border border-[#FDE68A] text-xs">
                  <span className="text-[#1F1E1D]">{s.subject}</span>
                  <span className="text-[#B45309] font-medium">{s.You}%</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-[#1F1E1D]">Goal: {target}% in Mid-Term</h3>
              <Target size={16} className="text-[#F5A623]" />
            </div>
            <ProgressBar value={(overall / target) * 100} tone="amber" />
            <p className="text-[11px] text-[#8E8A80] mt-2">
              {focus.length
                ? `You are at ${overall}% — improve ${focus.map((f) => f.subject).join(" and ")} to reach your target.`
                : "Your results will appear here once exams are published."}
            </p>
          </Panel>
        </div>
      </div>
    </StudentLayout>
  );
}
