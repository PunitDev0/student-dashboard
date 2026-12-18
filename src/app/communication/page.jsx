"use client";

import { useEffect, useMemo, useState } from "react";
import { Megaphone, MessageSquare, Search, Send, Bell, Inbox, Calendar } from "lucide-react";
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
} from "@/components/student/ui-kit";
import { NOTICES, INITIAL_MESSAGES, fmtDate } from "@/lib/student-data";

const NOTICE_PAGE = 5;
const MSG_PAGE = 5;
const CAT_TONE = { Exam: "dark", Fee: "rose", Event: "amber", Academic: "green", Holiday: "sand", General: "outline" };

export default function CommunicationPage() {
  const [tab, setTab] = useState("notices");
  const [cat, setCat] = useState("all");
  const [nPage, setNPage] = useState(1);
  const [openNotice, setOpenNotice] = useState(NOTICES[0]?.id ?? null);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [selected, setSelected] = useState(INITIAL_MESSAGES[0]?.id ?? null);
  const [query, setQuery] = useState("");
  const [mPage, setMPage] = useState(1);
  const [reply, setReply] = useState("");

  const categories = ["all", ...new Set(NOTICES.map((n) => n.category))];
  const notices = useMemo(() => NOTICES.filter((n) => cat === "all" || n.category === cat), [cat]);
  useEffect(() => setNPage(1), [cat]);
  const pagedNotices = notices.slice((nPage - 1) * NOTICE_PAGE, nPage * NOTICE_PAGE);

  const filteredMsgs = useMemo(
    () => messages.filter((m) => `${m.from} ${m.subject}`.toLowerCase().includes(query.toLowerCase())),
    [messages, query]
  );
  useEffect(() => setMPage(1), [query]);
  const pagedMsgs = filteredMsgs.slice((mPage - 1) * MSG_PAGE, mPage * MSG_PAGE);
  const active = messages.find((m) => m.id === selected);
  const unread = messages.filter((m) => m.unread).length;

  const pick = (m) => {
    setSelected(m.id);
    setMessages((prev) => prev.map((x) => (x.id === m.id ? { ...x, unread: false } : x)));
  };

  const send = (e) => {
    e.preventDefault();
    if (!reply.trim() || !active) return;
    setMessages((prev) =>
      prev.map((m) => (m.id === active.id ? { ...m, replies: [...m.replies, { sender: "Me", text: reply.trim(), time: "Just now" }] } : m))
    );
    setReply("");
  };

  return (
    <StudentLayout>
      <PageHeader
        badge="School Communication"
        icon={Megaphone}
        title="Notices & Messages"
        subtitle="Circulars from the school and direct messages from your teachers"
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard label="Unread Messages" value={unread} hint="From teachers" icon={Bell} tone="amber" />
        <StatCard label="Notices This Month" value={NOTICES.filter((n) => n.date >= "2026-11-01").length} hint="School circulars" icon={Megaphone} tone="dark" />
        <div className="col-span-2 lg:col-span-1">
          <StatCard label="Important" value={NOTICES.filter((n) => n.priority === "high").length} hint="High priority notices" icon={Calendar} tone="rose" />
        </div>
      </div>

      <Chips
        value={tab}
        onChange={setTab}
        options={[
          { value: "notices", label: "School Notices", count: NOTICES.length },
          { value: "messages", label: "Teacher Messages", count: messages.length },
        ]}
      />

      {tab === "notices" && (
        <>
          <Panel className="p-3">
            <Chips value={cat} onChange={setCat} options={categories.map((c) => ({ value: c, label: c === "all" ? "All" : c }))} />
          </Panel>
          <div className="space-y-3">
            {pagedNotices.map((n) => {
              const isOpen = openNotice === n.id;
              return (
                <Panel key={n.id} className="overflow-hidden hover:shadow-md transition-all">
                  <button onClick={() => setOpenNotice(isOpen ? null : n.id)} className="w-full text-left p-4 sm:p-5 cursor-pointer">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <Pill tone={CAT_TONE[n.category]}>{n.category}</Pill>
                      {n.priority === "high" && <Pill tone="rose">Important</Pill>}
                      <span className="text-[11px] text-[#8E8A80] ml-auto">{fmtDate(n.date)}</span>
                    </div>
                    <h3 className="text-sm text-[#1F1E1D]">{n.title}</h3>
                    <p className="text-[11px] text-[#8E8A80] mt-0.5">From {n.from}</p>
                    {isOpen && (
                      <p className="mt-3 text-xs text-[#6E6A60] leading-relaxed bg-[#FBF9F4] border border-[#ECE7DE] rounded-xl p-3.5">{n.body}</p>
                    )}
                  </button>
                </Panel>
              );
            })}
          </div>
          <Pager page={nPage} pageSize={NOTICE_PAGE} total={notices.length} onChange={setNPage} noun="notices" />
        </>
      )}

      {tab === "messages" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <Panel className="lg:col-span-5 overflow-hidden">
            <div className="p-3.5 border-b border-[#ECE7DE] bg-[#FBF9F4]">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E8A80]" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search teacher or subject..." className={inputCls + " !rounded-full pl-9 bg-white"} />
              </div>
            </div>
            <div className="divide-y divide-[#ECE7DE]">
              {pagedMsgs.length === 0 && <EmptyState title="No messages" text="Nothing matches your search." />}
              {pagedMsgs.map((m) => (
                <button
                  key={m.id}
                  onClick={() => pick(m)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    selected === m.id ? "bg-[#FBF9F4] border-l-4 border-l-[#1F1E1D]" : "hover:bg-[#FBF9F4] border-l-4 border-l-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className={`text-xs text-[#1F1E1D] truncate ${m.unread ? "font-semibold" : ""}`}>{m.from}</span>
                    <span className="text-[10px] text-[#8E8A80] shrink-0">{m.date}</span>
                  </div>
                  <p className="text-[11px] text-[#B45309] truncate">{m.role}</p>
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-xs text-[#6E6A60] truncate">{m.subject}</p>
                    {m.unread && <span className="w-2 h-2 rounded-full bg-[#F5A623] shrink-0" />}
                  </div>
                </button>
              ))}
            </div>
            <Pager embedded page={mPage} pageSize={MSG_PAGE} total={filteredMsgs.length} onChange={setMPage} noun="messages" />
          </Panel>

          <Panel className="lg:col-span-7 p-5 sm:p-6 flex flex-col min-h-[460px]">
            {active ? (
              <>
                <div className="pb-4 border-b border-[#ECE7DE]">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#1F1E1D] text-[#F5A623] flex items-center justify-center text-sm font-semibold shrink-0">
                      {active.from.replace(/^(Dr\.|Mr\.|Mrs\.|Ms\.|Coach)\s/, "").charAt(0)}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base text-[#1F1E1D] truncate">{active.subject}</h2>
                      <p className="text-[11px] text-[#8E8A80]">
                        {active.from} • {active.role} • {active.date}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 py-4 space-y-3 overflow-y-auto">
                  <div className="max-w-[85%] bg-[#FBF9F4] border border-[#ECE7DE] rounded-2xl rounded-tl-sm p-3.5 text-xs text-[#1F1E1D] leading-relaxed">{active.body}</div>
                  {active.replies.map((r, i) => (
                    <div key={i} className="max-w-[85%] ml-auto bg-[#1F1E1D] text-white rounded-2xl rounded-tr-sm p-3.5 text-xs leading-relaxed">
                      {r.text}
                      <p className="text-[10px] text-white/60 mt-1">{r.time}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={send} className="pt-3 border-t border-[#ECE7DE] flex gap-2">
                  <textarea
                    rows={2}
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder={`Reply to ${active.from}...`}
                    className={inputCls + " h-auto py-2 resize-none"}
                  />
                  <Button type="submit" className={btnPrimary + " h-auto px-4 rounded-2xl"}>
                    <Send size={15} className="text-[#F5A623]" />
                  </Button>
                </form>
              </>
            ) : (
              <EmptyState icon={MessageSquare} title="Select a message" text="Pick a conversation from the left to read and reply." />
            )}
          </Panel>
        </div>
      )}
    </StudentLayout>
  );
}
