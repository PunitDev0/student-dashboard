"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  User,
  CalendarDays,
  UserCheck,
  BookOpenCheck,
  FileCheck2,
  TrendingUp,
  Wallet,
  Library,
  Megaphone,
  GraduationCap,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  Clock,
  Sparkles,
  ChevronRight,
  ChevronsUpDown,
} from "lucide-react";
import {
  STUDENT,
  NOTICES,
  INITIAL_MESSAGES,
  UPCOMING_EXAMS,
  daysFromToday,
  fmtDate,
  TODAY_ISO,
} from "@/lib/student-data";

const NAV = [
  {
    label: "Main Workspace",
    items: [
      { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard, badge: "Live" },
      { title: "My Profile", href: "/profile", icon: User },
    ],
  },
  {
    label: "Academics",
    items: [
      { title: "Class Timetable", href: "/timetable", icon: CalendarDays },
      { title: "My Attendance", href: "/attendance", icon: UserCheck },
      { title: "Assignments & HW", href: "/assignments", icon: BookOpenCheck },
      { title: "Exams & Results", href: "/exams", icon: FileCheck2 },
      { title: "Progress Report", href: "/progress", icon: TrendingUp },
    ],
  },
  {
    label: "Campus Services",
    items: [
      { title: "Fees & Payments", href: "/fees", icon: Wallet },
      { title: "Library", href: "/library", icon: Library },
      { title: "Notices & Messages", href: "/communication", icon: Megaphone },
    ],
  },
];

const ALL_ITEMS = NAV.flatMap((s) => s.items);

function SidebarBody({ pathname, onNavigate }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const nextExam = UPCOMING_EXAMS[0];
  const days = daysFromToday(nextExam.date);

  const logout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("studentData");
    router.push("/login");
  };

  return (
    <div className="flex h-full w-full flex-col bg-[#FBF9F4]">
      {/* Brand */}
      <div className="px-3 pt-3 pb-3 border-b border-[#ECE7DE]/70">
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-3 p-1.5 rounded-2xl hover:bg-[#F3EFE6] transition-all group"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#1F1E1D] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition">
            <GraduationCap className="w-5 h-5 text-[#F5A623]" />
          </div>
          <div className="flex flex-col text-left leading-tight min-w-0">
            <span className="text-sm font-semibold text-[#1F1E1D] tracking-tight truncate">School ERP</span>
            <span className="text-[11px] text-[#B45309] flex items-center gap-1 mt-0.5">
              Student Portal
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
            </span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        {NAV.map((section) => (
          <div key={section.label} className="py-1">
            <p className="text-[11px] font-medium tracking-wider text-[#8A857B] uppercase px-2.5 pt-2 pb-1 select-none">
              {section.label}
            </p>
            <div className="flex flex-col gap-1">
              {section.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-[13.5px] font-medium transition-all select-none ${
                      active
                        ? "bg-[#1F1E1D] text-white shadow-xs"
                        : "text-[#6E6A60] hover:text-[#1F1E1D] hover:bg-[#F3EFE6]"
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <item.icon size={18} className={`shrink-0 ${active ? "text-[#F5A623]" : "text-[#8E8A80]"}`} />
                      <span className="truncate">{item.title}</span>
                    </span>
                    {item.badge && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium leading-none shrink-0 ${
                          active ? "bg-white/20 text-[#F5A623]" : "bg-[#FEF5E7] text-[#B45309] border border-[#FDE68A]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}

        {/* Exam countdown card */}
        <div className="pt-3 pb-1">
          <div className="p-3.5 rounded-2xl bg-[#FEF9EE] border border-[#F6E3B8] text-left">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#9A6B0A] mb-1">
              <Sparkles size={14} className="text-[#F5A623]" />
              <span>Mid-Term in {days} days</span>
            </div>
            <p className="text-xs text-[#7A6B52] leading-relaxed mb-2.5">
              Starts with {nextExam.subject} on {fmtDate(nextExam.date)}. Check your date sheet.
            </p>
            <Link
              href="/exams"
              onClick={onNavigate}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1F1E1D] hover:text-[#B45309] transition"
            >
              View date sheet <ChevronRight size={13} />
            </Link>
          </div>
        </div>
      </nav>

      {/* Footer profile */}
      <div className="border-t border-[#ECE7DE]/70 px-3 pt-2 pb-3 relative">
        {menuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
            <div className="absolute bottom-full left-3 right-3 mb-2 z-50 rounded-2xl border border-[#ECE7DE] bg-white shadow-xl p-1.5">
              <div className="px-2.5 py-1.5">
                <div className="text-xs text-[#1F1E1D]">{STUDENT.name}</div>
                <div className="text-[11px] text-[#8E8A80] truncate">{STUDENT.email}</div>
                <div className="text-[10px] text-[#B45309] mt-0.5">
                  {STUDENT.className} – Section {STUDENT.section} • Roll #{STUDENT.rollNo}
                </div>
              </div>
              <div className="my-1 h-px bg-[#ECE7DE]" />
              <Link
                href="/profile"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate?.();
                }}
                className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs text-[#1F1E1D] hover:bg-[#F3EFE6]"
              >
                <User size={14} className="text-[#8E8A80]" /> My Profile
              </Link>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs text-rose-600 hover:bg-rose-50 cursor-pointer"
              >
                <LogOut size={14} className="text-rose-500" /> Logout Portal
              </button>
            </div>
          </>
        )}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex w-full items-center gap-3 p-2.5 rounded-2xl bg-white hover:bg-[#F3EFE6] border border-[#ECE7DE] transition-all cursor-pointer text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1F1E1D] text-[#F5A623] flex items-center justify-center text-sm font-semibold shrink-0">
            {STUDENT.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-[#1F1E1D] truncate leading-tight">{STUDENT.name}</div>
            <div className="text-[11px] text-[#8E8A80] truncate mt-0.5">{STUDENT.admissionNo}</div>
          </div>
          <ChevronsUpDown size={15} className="text-[#8E8A80] shrink-0" />
        </button>
      </div>
    </div>
  );
}

function Header({ pathname, onMenu }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [bellOpen, setBellOpen] = useState(false);
  const searchRef = useRef(null);

  const current = ALL_ITEMS.find((i) => pathname === i.href || pathname.startsWith(i.href + "/"));
  const results = useMemo(
    () => (query.trim() ? ALL_ITEMS.filter((i) => i.title.toLowerCase().includes(query.toLowerCase())) : []),
    [query]
  );
  const unreadMsgs = INITIAL_MESSAGES.filter((m) => m.unread);
  const alerts = [
    ...NOTICES.filter((n) => n.priority === "high").map((n) => ({ id: n.id, title: n.title, meta: n.from, href: "/communication" })),
    ...unreadMsgs.map((m) => ({ id: m.id, title: m.subject, meta: `Message from ${m.from}`, href: "/communication" })),
  ];

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="h-16 shrink-0 flex items-center gap-3 px-3 sm:px-6 border-b border-[#ECE7DE] bg-[#FBF9F4]/95 backdrop-blur-md relative z-30">
      <button
        onClick={onMenu}
        className="lg:hidden w-9 h-9 rounded-full border border-[#E0DBD0] bg-white flex items-center justify-center cursor-pointer"
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>

      <div className="flex items-center gap-3 min-w-0">
        <h2 className="text-base sm:text-lg font-medium text-[#1F1E1D] tracking-tight truncate">
          {current?.title || "Student Portal"}
        </h2>
        <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE5] border border-[#E3DDD1] text-[11px] text-[#6E6A60]">
          <Clock size={12} className="text-[#F5A623]" />
          <span>{fmtDate(TODAY_ISO)} • Monday</span>
        </div>
      </div>

      {/* Quick search */}
      <div className="hidden md:block relative flex-1 max-w-sm mx-auto">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E8A80] pointer-events-none" />
        <input
          ref={searchRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) {
              router.push(results[0].href);
              setQuery("");
            }
            if (e.key === "Escape") setQuery("");
          }}
          placeholder="Jump to timetable, fees, exams..."
          className="w-full pl-9 pr-10 py-2 bg-white border border-[#E0DBD0] rounded-full text-xs text-[#1F1E1D] placeholder:text-[#8E8A80] focus:outline-none focus:ring-2 focus:ring-[#1F1E1D]/10 focus:border-[#1F1E1D]"
        />
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] text-[#8E8A80] font-mono">⌘K</span>
        {results.length > 0 && (
          <div className="absolute top-full mt-2 left-0 right-0 rounded-2xl border border-[#ECE7DE] bg-white shadow-xl p-1.5 z-50">
            {results.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                onClick={() => setQuery("")}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-[#1F1E1D] hover:bg-[#F3EFE6]"
              >
                <r.icon size={15} className="text-[#8E8A80]" />
                {r.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 ml-auto relative">
        <div className="relative">
          <button
            onClick={() => setBellOpen((v) => !v)}
            className="relative w-9 h-9 rounded-full border border-[#E0DBD0] bg-white hover:bg-[#F3EFE6] flex items-center justify-center cursor-pointer"
            aria-label="Notifications"
          >
            <Bell size={16} className="text-[#1F1E1D]" />
            {alerts.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#F5A623] text-[#1F1E1D] text-[9px] font-semibold flex items-center justify-center">
                {alerts.length}
              </span>
            )}
          </button>
          {bellOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setBellOpen(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 max-w-[85vw] rounded-2xl border border-[#ECE7DE] bg-white shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-[#ECE7DE] flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1F1E1D]">Notifications</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FEF5E7] text-[#B45309] border border-[#FDE68A]">
                    {alerts.length} new
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-[#ECE7DE]">
                  {alerts.map((a) => (
                    <Link
                      key={a.id}
                      href={a.href}
                      onClick={() => setBellOpen(false)}
                      className="block px-4 py-3 hover:bg-[#FBF9F4]"
                    >
                      <p className="text-xs text-[#1F1E1D] line-clamp-1">{a.title}</p>
                      <p className="text-[11px] text-[#8E8A80] mt-0.5">{a.meta}</p>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/communication"
                  onClick={() => setBellOpen(false)}
                  className="block text-center text-xs py-2.5 bg-[#F8F6F1] text-[#1F1E1D] hover:bg-[#F3EFE6] border-t border-[#ECE7DE]"
                >
                  View all notices & messages
                </Link>
              </div>
            </>
          )}
        </div>

        <Link
          href="/profile"
          className="hidden sm:flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-[#E0DBD0] bg-white hover:bg-[#F3EFE6]"
        >
          <span className="w-7 h-7 rounded-full bg-[#1F1E1D] text-[#F5A623] flex items-center justify-center text-xs font-semibold">
            {STUDENT.name.charAt(0)}
          </span>
          <span className="text-xs text-[#1F1E1D]">{STUDENT.firstName}</span>
        </Link>
      </div>
    </header>
  );
}

export default function StudentLayout({ children }) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F6F4EE] text-[#1F1E1D]">
      <aside className="hidden lg:block w-70 shrink-0 border-r border-[#ECE7DE]">
        <SidebarBody pathname={pathname} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 max-w-[85vw] border-r border-[#ECE7DE] shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white border border-[#E0DBD0] flex items-center justify-center cursor-pointer"
              aria-label="Close menu"
            >
              <X size={16} />
            </button>
            <SidebarBody pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col h-screen">
        <Header pathname={pathname} onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 md:p-6 w-full min-w-0 bg-[#F6F4EE]">
          <div className="w-full min-w-0 space-y-4 pb-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
