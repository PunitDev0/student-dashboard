"use client";

import { ChevronLeft, ChevronRight, Sparkles, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

// ── shared class strings (warm cream / charcoal / amber palette) ──
export const btnPrimary =
  "bg-[#1F1E1D] hover:bg-[#33312E] text-white rounded-full text-xs font-normal h-9 px-4 shadow-xs cursor-pointer gap-1.5";
export const btnOutline =
  "bg-white border border-[#E0DBD0] text-[#1F1E1D] hover:bg-[#F3EFE6] rounded-full text-xs font-normal h-9 px-4 shadow-xs cursor-pointer gap-1.5";
export const inputCls =
  "w-full text-xs rounded-xl border border-[#E0DBD0] bg-[#FBF9F4] text-[#1F1E1D] h-9 px-3 outline-none focus:border-[#1F1E1D] focus:ring-2 focus:ring-[#1F1E1D]/10 placeholder:text-[#9E9A90]";

export function Panel({ className, children, ...props }) {
  return (
    <div className={cn("rounded-2xl border border-[#ECE7DE] bg-white shadow-xs min-w-0", className)} {...props}>
      {children}
    </div>
  );
}

export function PageHeader({ badge, icon: Icon, title, subtitle, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="min-w-0">
        {badge && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#FEF5E7] text-[#B45309] border border-[#FDE68A] mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#F5A623]" />
            {badge}
          </span>
        )}
        <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-[#1F1E1D] flex items-center gap-2">
          {Icon && <Icon className="h-6 w-6 shrink-0" />}
          <span className="truncate">{title}</span>
        </h1>
        {subtitle && <p className="text-xs sm:text-sm text-[#8E8A80] mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

const TONES = {
  default: { box: "bg-[#EFECE5] text-[#1F1E1D]", val: "text-[#1F1E1D]" },
  dark: { box: "bg-[#1F1E1D] text-[#F5A623]", val: "text-[#1F1E1D]" },
  amber: { box: "bg-[#FEF5E7] text-[#B45309]", val: "text-[#B45309]" },
  green: { box: "bg-[#E8F5E9] text-[#2D6A4F]", val: "text-[#2D6A4F]" },
  rose: { box: "bg-rose-50 text-rose-600", val: "text-rose-600" },
};

export function StatCard({ label, value, hint, icon: Icon, tone = "default" }) {
  const t = TONES[tone] || TONES.default;
  return (
    <Panel className="p-4 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[11.5px] text-[#8E8A80]">{label}</p>
        <p className={cn("text-2xl font-medium mt-0.5 leading-tight", t.val)}>{value}</p>
        {hint && <p className="text-[11px] text-[#8E8A80] mt-0.5 truncate">{hint}</p>}
      </div>
      {Icon && (
        <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shrink-0", t.box)}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </Panel>
  );
}

const PILL = {
  amber: "bg-[#FEF5E7] text-[#B45309] border-[#FDE68A]",
  green: "bg-[#E8F5E9] text-[#2D6A4F] border-[#C8E6C9]",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  sand: "bg-[#EFECE5] text-[#1F1E1D] border-[#E5E0D5]",
  dark: "bg-[#1F1E1D] text-white border-[#1F1E1D]",
  outline: "bg-[#FBF9F4] text-[#78746B] border-[#E0DBD0]",
};

export function Pill({ tone = "sand", className, children }) {
  return (
    <span className={cn("inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] border whitespace-nowrap", PILL[tone], className)}>
      {children}
    </span>
  );
}

export function Chips({ options, value, onChange }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer border shrink-0",
            value === o.value
              ? "bg-[#1F1E1D] text-white border-[#1F1E1D] shadow-xs"
              : "bg-white text-[#6E6A60] border-[#E0DBD0] hover:bg-[#F3EFE6]"
          )}
        >
          {o.label}
          {o.count !== undefined && <span className="ml-1.5 opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function ProgressBar({ value, tone = "dark", className }) {
  const color = { dark: "bg-[#1F1E1D]", amber: "bg-[#F5A623]", green: "bg-[#2D6A4F]", rose: "bg-rose-500" }[tone];
  return (
    <div className={cn("w-full h-1.5 bg-[#EFECE5] rounded-full overflow-hidden", className)}>
      <div className={cn("h-full rounded-full", color)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function EmptyState({ title, text, icon: Icon = Inbox }) {
  return (
    <div className="text-center py-12 px-4">
      <Icon className="w-10 h-10 text-[#C6C0B4] mx-auto mb-2" />
      <p className="text-sm text-[#1F1E1D]">{title}</p>
      {text && <p className="text-xs text-[#8E8A80] mt-1">{text}</p>}
    </div>
  );
}

export function Pager({ page, pageSize, total, onChange, noun = "records", embedded = false }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-2.5 text-xs text-[#78746B]",
        embedded ? "bg-[#F8F6F1] border-t border-[#ECE7DE]" : "bg-white rounded-2xl border border-[#ECE7DE] shadow-xs"
      )}
    >
      <div>
        Showing <span className="font-medium text-[#1F1E1D]">{from}</span> to{" "}
        <span className="font-medium text-[#1F1E1D]">{to}</span> of{" "}
        <span className="font-medium text-[#1F1E1D]">{total}</span> {noun}
      </div>
      <div className="flex items-center gap-1">
        <button
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="h-7 px-2.5 rounded-full border border-[#E0DBD0] bg-white text-[#1F1E1D] hover:bg-[#F3EFE6] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center"
        >
          <ChevronLeft className="w-3.5 h-3.5 mr-0.5" /> Prev
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={cn(
              "w-7 h-7 rounded-full transition-colors cursor-pointer",
              p === page ? "bg-[#1F1E1D] text-white font-medium" : "text-[#6E6A60] hover:bg-[#EFECE5]"
            )}
          >
            {p}
          </button>
        ))}
        <button
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
          className="h-7 px-2.5 rounded-full border border-[#E0DBD0] bg-white text-[#1F1E1D] hover:bg-[#F3EFE6] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer inline-flex items-center"
        >
          Next <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
        </button>
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div>
      <label className="text-xs text-[#6E6A60] mb-1 block">{label}</label>
      {children}
    </div>
  );
}
