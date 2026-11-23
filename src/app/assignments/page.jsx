"use client";

import { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, Search, Paperclip, Calendar, Upload, CheckCircle2, Award, ClipboardList, Send, Clock } from "lucide-react";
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
  Chips,
  Pager,
  EmptyState,
  Field,
  inputCls,
  btnPrimary,
  btnOutline,
} from "@/components/student/ui-kit";
import { INITIAL_ASSIGNMENTS, SUBJECTS, subjectMeta, fmtDate, daysFromToday, TODAY_ISO } from "@/lib/student-data";

const PAGE_SIZE = 6;

const STATUS = {
  pending: { label: "Pending", tone: "amber" },
  overdue: { label: "Overdue", tone: "rose" },
  submitted: { label: "Submitted", tone: "sand" },
  graded: { label: "Graded", tone: "green" },
};

function dueLabel(a) {
  if (a.status === "graded" || a.status === "submitted") return `Due ${fmtDate(a.dueDate)}`;
  const d = daysFromToday(a.dueDate);
  if (d < 0) return `${Math.abs(d)} day${Math.abs(d) > 1 ? "s" : ""} overdue`;
  if (d === 0) return "Due today";
  return `Due in ${d} day${d > 1 ? "s" : ""}`;
}

export default function AssignmentsPage() {
  const [items, setItems] = useState(INITIAL_ASSIGNMENTS);
  const [tab, setTab] = useState("all");
  const [subject, setSubject] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [active, setActive] = useState(null);
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState("");
  const [toast, setToast] = useState("");

  const counts = useMemo(
    () => ({
      all: items.length,
      pending: items.filter((a) => a.status === "pending").length,
      overdue: items.filter((a) => a.status === "overdue").length,
      submitted: items.filter((a) => a.status === "submitted").length,
      graded: items.filter((a) => a.status === "graded").length,
    }),
    [items]
  );

  const graded = items.filter((a) => a.status === "graded");
  const avgScore = graded.length
    ? Math.round((graded.reduce((s, a) => s + a.marks, 0) / graded.reduce((s, a) => s + a.maxMarks, 0)) * 100)
    : 0;

  const filtered = useMemo(
    () =>
      items
        .filter((a) => (tab === "all" ? true : a.status === tab))
        .filter((a) => (subject === "all" ? true : a.subject === subject))
        .filter((a) => `${a.title} ${a.subject}`.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => {
          const order = { overdue: 0, pending: 1, submitted: 2, graded: 3 };
          return order[a.status] - order[b.status] || a.dueDate.localeCompare(b.dueDate);
        }),
    [items, tab, subject, query]
  );

  useEffect(() => setPage(1), [tab, subject, query]);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openDialog = (a) => {
    setActive(a);
    setNotes("");
    setFileName("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (!active) return;
    setItems((prev) =>
      prev.map((a) =>
        a.id === active.id
          ? { ...a, status: "submitted", submittedOn: TODAY_ISO, submissionFile: fileName || "submission.pdf", submissionNotes: notes }
          : a
      )
    );
    setToast(`"${active.title}" submitted successfully.`);
    setTimeout(() => setToast(""), 3500);
    setActive(null);
  };

  const live = active ? items.find((a) => a.id === active.id) || active : null;
  const canSubmit = live && (live.status === "pending" || live.status === "overdue");

  return (
    <StudentLayout>
      <PageHeader
        badge="Homework & Practice Tasks"
        icon={BookOpenCheck}
        title="Assignments & Homework"
        subtitle="Track deadlines, submit your work online and review teacher feedback"
      />

      {toast && (
        <div className="p-3 bg-[#E8F5E9] text-[#2D6A4F] text-xs rounded-xl border border-[#C8E6C9] flex items-center gap-2">
          <CheckCircle2 size={14} /> {toast}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Total Assignments" value={counts.all} hint="This term" icon={ClipboardList} tone="dark" />
        <StatCard label="To Do" value={counts.pending + counts.overdue} hint={counts.overdue ? `${counts.overdue} overdue` : "Nothing overdue"} icon={Clock} tone="amber" />
        <StatCard label="Awaiting Grade" value={counts.submitted} hint="Submitted by you" icon={Upload} />
        <StatCard label="Average Score" value={`${avgScore}%`} hint={`${counts.graded} graded tasks`} icon={Award} tone="green" />
      </div>

      <Panel className="p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <Chips
          value={tab}
          onChange={setTab}
          options={[
            { value: "all", label: "All", count: counts.all },
            { value: "pending", label: "Pending", count: counts.pending },
            { value: "overdue", label: "Overdue", count: counts.overdue },
            { value: "submitted", label: "Submitted", count: counts.submitted },
            { value: "graded", label: "Graded", count: counts.graded },
          ]}
        />
        <div className="flex items-center gap-2">
          <select value={subject} onChange={(e) => setSubject(e.target.value)} className={inputCls + " !w-auto !rounded-full"}>
            <option value="all">All Subjects</option>
            {Object.keys(SUBJECTS)
              .filter((s) => items.some((a) => a.subject === s))
              .map((s) => (
                <option key={s}>{s}</option>
              ))}
          </select>
          <div className="relative w-44 sm:w-56">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E8A80]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search assignments..." className={inputCls + " !rounded-full pl-9"} />
          </div>
        </div>
      </Panel>

      {paged.length === 0 ? (
        <Panel>
          <EmptyState title="No assignments found" text="Try a different filter or search term." />
        </Panel>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {paged.map((a) => {
            const m = subjectMeta(a.subject);
            const st = STATUS[a.status];
            return (
              <Panel key={a.id} className="p-5 flex flex-col justify-between hover:shadow-md transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px]" style={{ background: m.bg, color: m.fg }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.dot }} />
                      {a.subject}
                    </span>
                    <Pill tone={st.tone}>{st.label}</Pill>
                  </div>
                  <h3 className="text-sm text-[#1F1E1D] leading-snug line-clamp-2 min-h-[2.5rem]">{a.title}</h3>
                  <p className="text-xs text-[#8E8A80] mt-1 line-clamp-2 leading-relaxed">{a.description}</p>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#6E6A60]">
                    <span className={`inline-flex items-center gap-1 ${a.status === "overdue" ? "text-rose-600" : ""}`}>
                      <Calendar size={12} /> {dueLabel(a)}
                    </span>
                    <span>Max {a.maxMarks} marks</span>
                  </div>

                  {a.status === "graded" && (
                    <div className="mt-3 p-3 rounded-xl bg-[#F8F6F1] border border-[#ECE7DE]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#8E8A80]">Score</span>
                        <span className="text-[#2D6A4F] font-medium">
                          {a.marks} / {a.maxMarks}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#6E6A60] mt-1 line-clamp-2">&ldquo;{a.feedback}&rdquo;</p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#ECE7DE] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#8E8A80] truncate min-w-0">
                    <Paperclip size={12} className="shrink-0" />
                    <span className="truncate">{a.attachment}</span>
                  </span>
                  {a.status === "pending" || a.status === "overdue" ? (
                    <Button onClick={() => openDialog(a)} className={btnPrimary + " h-8 shrink-0"}>
                      <Upload size={13} className="text-[#F5A623]" /> Submit
                    </Button>
                  ) : (
                    <Button onClick={() => openDialog(a)} className={btnOutline + " h-8 shrink-0"}>
                      View
                    </Button>
                  )}
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      <Pager page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} noun="assignments" />

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="sm:max-w-[520px] max-h-[90vh] overflow-y-auto rounded-3xl border-[#ECE7DE] bg-white">
          {live && (
            <>
              <DialogHeader>
                <DialogTitle className="text-base font-normal text-[#1F1E1D] pr-6">{live.title}</DialogTitle>
                <DialogDescription className="text-xs text-[#8E8A80]">
                  {live.subject} • {subjectMeta(live.subject).teacher} • Max {live.maxMarks} marks
                </DialogDescription>
              </DialogHeader>

              <div className="text-xs text-[#6E6A60] bg-[#FBF9F4] border border-[#ECE7DE] rounded-xl p-3 leading-relaxed">
                {live.description}
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#8E8A80]">
                  <span>Assigned {fmtDate(live.assignedOn)}</span>
                  <span className={live.status === "overdue" ? "text-rose-600" : ""}>Due {fmtDate(live.dueDate)}</span>
                  <span className="inline-flex items-center gap-1"><Paperclip size={11} /> {live.attachment}</span>
                </div>
              </div>

              {canSubmit && (
                <form onSubmit={submit} className="space-y-3">
                  {live.status === "overdue" && (
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] text-rose-700">
                      This assignment is past its due date. Late submissions may attract a mark deduction.
                    </div>
                  )}
                  <Field label="Upload your work">
                    <input
                      type="file"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                      className="block w-full text-xs text-[#6E6A60] file:mr-3 file:rounded-full file:border-0 file:bg-[#1F1E1D] file:px-4 file:py-2 file:text-xs file:text-white hover:file:bg-[#33312E] cursor-pointer"
                    />
                  </Field>
                  <Field label="Notes for teacher (optional)">
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Mention anything your teacher should know..."
                      className={inputCls + " h-auto py-2 resize-none"}
                    />
                  </Field>
                  <DialogFooter>
                    <Button type="button" onClick={() => setActive(null)} className={btnOutline}>
                      Cancel
                    </Button>
                    <Button type="submit" className={btnPrimary}>
                      <Send size={13} className="text-[#F5A623]" /> Submit Assignment
                    </Button>
                  </DialogFooter>
                </form>
              )}

              {live.status === "submitted" && (
                <div className="p-3 rounded-xl bg-[#FEF5E7] border border-[#FDE68A] text-xs text-[#B45309] space-y-1">
                  <p className="font-medium">Submitted on {fmtDate(live.submittedOn)}</p>
                  <p className="inline-flex items-center gap-1"><Paperclip size={12} /> {live.submissionFile}</p>
                  <p className="text-[11px]">Waiting for {subjectMeta(live.subject).teacher} to grade your work.</p>
                </div>
              )}

              {live.status === "graded" && (
                <div className="p-4 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#2D6A4F] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Graded</span>
                    <span className="text-lg font-medium">
                      {live.marks} / {live.maxMarks}
                    </span>
                  </div>
                  <p className="text-[#1F1E1D]">&ldquo;{live.feedback}&rdquo;</p>
                  <p className="text-[11px] text-[#4B7A5E] inline-flex items-center gap-1"><Paperclip size={11} /> {live.submissionFile} • {fmtDate(live.submittedOn)}</p>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </StudentLayout>
  );
}
