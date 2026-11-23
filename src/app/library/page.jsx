"use client";

import { useEffect, useMemo, useState } from "react";
import { Library, Search, BookMarked, Clock, AlertCircle, CheckCircle2, BookOpen, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import StudentLayout from "@/components/student/StudentLayout";
import {
  Panel,
  PageHeader,
  StatCard,
  Pill,
  Chips,
  Pager,
  EmptyState,
  inputCls,
  btnPrimary,
  btnOutline,
} from "@/components/student/ui-kit";
import { ISSUED_BOOKS, INITIAL_CATALOG, BOOK_HISTORY, fmtDate, daysFromToday } from "@/lib/student-data";

const CATALOG_PAGE = 6;
const HISTORY_PAGE = 4;

export default function LibraryPage() {
  const [tab, setTab] = useState("issued");
  const [issued, setIssued] = useState(ISSUED_BOOKS);
  const [catalog, setCatalog] = useState(INITIAL_CATALOG);
  const [reserved, setReserved] = useState([]);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [cPage, setCPage] = useState(1);
  const [hPage, setHPage] = useState(1);
  const [toast, setToast] = useState("");

  const categories = ["all", ...new Set(INITIAL_CATALOG.map((b) => b.category))];
  const filtered = useMemo(
    () =>
      catalog
        .filter((b) => category === "all" || b.category === category)
        .filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(query.toLowerCase())),
    [catalog, category, query]
  );
  useEffect(() => setCPage(1), [category, query]);
  const pagedCatalog = filtered.slice((cPage - 1) * CATALOG_PAGE, cPage * CATALOG_PAGE);
  const pagedHistory = BOOK_HISTORY.slice((hPage - 1) * HISTORY_PAGE, hPage * HISTORY_PAGE);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const renew = (id) => {
    setIssued((prev) =>
      prev.map((b) => {
        if (b.id !== id) return b;
        const [y, m, d] = b.due.split("-").map(Number);
        const next = new Date(Date.UTC(y, m - 1, d + 7));
        return { ...b, due: next.toISOString().slice(0, 10), renewed: true };
      })
    );
    notify("Book renewed for 7 more days.");
  };

  const reserve = (b) => {
    setReserved((r) => [...r, b.id]);
    if (b.available > 0) setCatalog((prev) => prev.map((x) => (x.id === b.id ? { ...x, available: x.available - 1 } : x)));
    notify(b.available > 0 ? `"${b.title}" reserved — collect from the library desk within 2 days.` : `Added to waitlist for "${b.title}".`);
  };

  const dueSoon = issued.filter((b) => daysFromToday(b.due) <= 2).length;
  const fines = BOOK_HISTORY.reduce((s, b) => s + b.fine, 0);

  return (
    <StudentLayout>
      <PageHeader
        badge="School Library"
        icon={Library}
        title="Library"
        subtitle="Books you have borrowed, library catalogue search and reservations"
      />

      {toast && (
        <div className="p-3 bg-[#E8F5E9] text-[#2D6A4F] text-xs rounded-xl border border-[#C8E6C9] flex items-center gap-2">
          <CheckCircle2 size={14} /> {toast}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Currently Issued" value={`${issued.length} / 5`} hint="Borrowing limit 5 books" icon={BookMarked} tone="dark" />
        <StatCard label="Due Soon" value={dueSoon} hint="Within 2 days" icon={Clock} tone={dueSoon ? "amber" : "green"} />
        <StatCard label="Books Read" value={BOOK_HISTORY.length + issued.length} hint="This session" icon={BookOpen} tone="green" />
        <StatCard label="Fines Paid" value={`₹${fines}`} hint="No pending fines" icon={AlertCircle} />
      </div>

      <Chips
        value={tab}
        onChange={setTab}
        options={[
          { value: "issued", label: "My Books", count: issued.length },
          { value: "catalog", label: "Browse Catalogue", count: catalog.length },
          { value: "history", label: "Reading History", count: BOOK_HISTORY.length },
        ]}
      />

      {tab === "issued" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {issued.map((b) => {
            const d = daysFromToday(b.due);
            return (
              <Panel key={b.id} className="p-5 flex flex-col justify-between">
                <div className="flex gap-3">
                  <div className="w-12 h-16 rounded-lg bg-[#1F1E1D] flex items-center justify-center shrink-0">
                    <BookOpen size={20} className="text-[#F5A623]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm text-[#1F1E1D] leading-snug line-clamp-2">{b.title}</h3>
                    <p className="text-xs text-[#8E8A80] mt-0.5">{b.author}</p>
                  </div>
                </div>
                <div className="mt-4 text-[11px] text-[#6E6A60] flex items-center justify-between">
                  <span>Issued {fmtDate(b.issued)}</span>
                  <Pill tone={d < 0 ? "rose" : d <= 2 ? "amber" : "green"}>
                    {d < 0 ? `${Math.abs(d)}d overdue` : d === 0 ? "Due today" : `Due in ${d}d`}
                  </Pill>
                </div>
                <div className="mt-3 pt-3 border-t border-[#ECE7DE] flex items-center justify-between">
                  <span className="text-[11px] text-[#8E8A80]">Return by {fmtDate(b.due)}</span>
                  <Button disabled={b.renewed} onClick={() => renew(b.id)} className={btnOutline + " h-8"}>
                    <RotateCcw size={12} /> {b.renewed ? "Renewed" : "Renew"}
                  </Button>
                </div>
              </Panel>
            );
          })}
        </div>
      )}

      {tab === "catalog" && (
        <>
          <Panel className="p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <Chips
              value={category}
              onChange={setCategory}
              options={categories.map((c) => ({ value: c, label: c === "all" ? "All" : c }))}
            />
            <div className="relative w-full lg:w-64">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E8A80]" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title or author..." className={inputCls + " !rounded-full pl-9"} />
            </div>
          </Panel>

          {pagedCatalog.length === 0 ? (
            <Panel><EmptyState title="No books found" text="Try another title, author or category." /></Panel>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {pagedCatalog.map((b) => {
                const isRes = reserved.includes(b.id);
                return (
                  <Panel key={b.id} className="p-5 flex flex-col justify-between">
                    <div className="flex gap-3">
                      <div className="w-11 h-14 rounded-lg bg-[#EFECE5] flex items-center justify-center shrink-0">
                        <BookMarked size={18} className="text-[#78746B]" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm text-[#1F1E1D] leading-snug line-clamp-2">{b.title}</h3>
                        <p className="text-xs text-[#8E8A80] mt-0.5 truncate">{b.author}</p>
                        <div className="mt-1.5"><Pill tone="outline">{b.category}</Pill></div>
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#ECE7DE] flex items-center justify-between">
                      <Pill tone={b.available > 0 ? "green" : "rose"}>{b.available > 0 ? `${b.available} available` : "All issued"}</Pill>
                      <Button disabled={isRes} onClick={() => reserve(b)} className={btnPrimary + " h-8"}>
                        {isRes ? "Reserved" : b.available > 0 ? "Reserve" : "Join Waitlist"}
                      </Button>
                    </div>
                  </Panel>
                );
              })}
            </div>
          )}
          <Pager page={cPage} pageSize={CATALOG_PAGE} total={filtered.length} onChange={setCPage} noun="books" />
        </>
      )}

      {tab === "history" && (
        <Panel className="overflow-hidden">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-xs min-w-[600px]">
              <thead>
                <tr className="bg-[#F8F6F1] border-b border-[#ECE7DE] text-[#78746B] uppercase tracking-wider">
                  <th className="py-2.5 px-4">Book</th>
                  <th className="py-2.5 px-4">Issued</th>
                  <th className="py-2.5 px-4">Returned</th>
                  <th className="py-2.5 px-4 text-right">Fine</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DE] text-[#1F1E1D]">
                {pagedHistory.map((h) => (
                  <tr key={h.id} className="hover:bg-[#FAF8F4]">
                    <td className="py-3 px-4">
                      <p>{h.title}</p>
                      <p className="text-[11px] text-[#8E8A80]">{h.author}</p>
                    </td>
                    <td className="py-3 px-4 text-[#6E6A60]">{fmtDate(h.issued)}</td>
                    <td className="py-3 px-4 text-[#6E6A60]">{fmtDate(h.returned)}</td>
                    <td className="py-3 px-4 text-right">{h.fine ? <Pill tone="amber">₹{h.fine}</Pill> : <span className="text-[#9E9A90]">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pager embedded page={hPage} pageSize={HISTORY_PAGE} total={BOOK_HISTORY.length} onChange={setHPage} noun="records" />
        </Panel>
      )}
    </StudentLayout>
  );
}
