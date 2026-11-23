"use client";

import { useEffect, useMemo, useState } from "react";
import { Wallet, CreditCard, Smartphone, Landmark, Download, CheckCircle2, AlertCircle, Receipt, Clock } from "lucide-react";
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
  ProgressBar,
  btnPrimary,
  btnOutline,
} from "@/components/student/ui-kit";
import { INITIAL_FEES, inr, fmtDate, daysFromToday, TODAY_ISO, STUDENT } from "@/lib/student-data";

const PAGE_SIZE = 5;
const METHODS = [
  { id: "UPI", label: "UPI", desc: "GPay, PhonePe, Paytm", icon: Smartphone },
  { id: "Card", label: "Debit / Credit Card", desc: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "Net Banking", label: "Net Banking", desc: "All major banks", icon: Landmark },
];

const TONE = { Paid: "green", Pending: "amber", Overdue: "rose" };

export default function FeesPage() {
  const [fees, setFees] = useState(INITIAL_FEES);
  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);
  const [payFor, setPayFor] = useState(null); // array of fee ids
  const [method, setMethod] = useState("UPI");
  const [toast, setToast] = useState("");

  const total = fees.reduce((s, f) => s + f.amount, 0);
  const paid = fees.filter((f) => f.status === "Paid").reduce((s, f) => s + f.amount, 0);
  const due = total - paid;
  const dueItems = fees.filter((f) => f.status !== "Paid");

  const counts = {
    all: fees.length,
    due: dueItems.length,
    Paid: fees.filter((f) => f.status === "Paid").length,
  };

  const filtered = useMemo(
    () =>
      fees
        .filter((f) => (tab === "all" ? true : tab === "due" ? f.status !== "Paid" : f.status === "Paid"))
        .sort((a, b) => (a.status === "Paid" ? 1 : 0) - (b.status === "Paid" ? 1 : 0) || a.due.localeCompare(b.due)),
    [fees, tab]
  );
  useEffect(() => setPage(1), [tab]);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const payItems = payFor ? fees.filter((f) => payFor.includes(f.id)) : [];
  const payTotal = payItems.reduce((s, f) => s + f.amount, 0);

  const confirmPay = () => {
    const seed = Date.now().toString().slice(-5);
    setFees((prev) =>
      prev.map((f) =>
        payFor.includes(f.id)
          ? { ...f, status: "Paid", paidOn: TODAY_ISO, mode: method, receipt: `RCP-26-${seed}-${f.id.slice(1)}` }
          : f
      )
    );
    setToast(`Payment of ${inr(payTotal)} received via ${method}. Receipt generated.`);
    setTimeout(() => setToast(""), 4000);
    setPayFor(null);
  };

  const downloadReceipt = (f) => {
    const text = [
      "SCHOOL ERP — FEE RECEIPT",
      "------------------------------------------",
      `Receipt No : ${f.receipt}`,
      `Student    : ${STUDENT.name} (${STUDENT.admissionNo})`,
      `Class      : ${STUDENT.className} - ${STUDENT.section}`,
      `Fee        : ${f.title}`,
      `Amount     : ${inr(f.amount)}`,
      `Paid On    : ${fmtDate(f.paidOn)}`,
      `Mode       : ${f.mode}`,
      "------------------------------------------",
      "This is a computer generated receipt.",
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = `${f.receipt}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <StudentLayout>
      <PageHeader
        badge={`Fee Ledger ${STUDENT.academicYear}`}
        icon={Wallet}
        title="Fees & Payments"
        subtitle="Fee structure, pending dues, online payment and downloadable receipts"
        actions={
          dueItems.length > 0 && (
            <Button onClick={() => setPayFor(dueItems.map((f) => f.id))} className={btnPrimary}>
              <CreditCard size={14} className="text-[#F5A623]" /> Pay All Dues • {inr(due)}
            </Button>
          )
        }
      />

      {toast && (
        <div className="p-3 bg-[#E8F5E9] text-[#2D6A4F] text-xs rounded-xl border border-[#C8E6C9] flex items-center gap-2">
          <CheckCircle2 size={14} /> {toast}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Total Fee (Session)" value={inr(total)} hint={`${fees.length} fee heads`} icon={Wallet} tone="dark" />
        <StatCard label="Paid" value={inr(paid)} hint={`${counts.Paid} payments`} icon={CheckCircle2} tone="green" />
        <StatCard label="Outstanding" value={inr(due)} hint={`${counts.due} pending`} icon={AlertCircle} tone={due ? "rose" : "green"} />
        <StatCard label="Next Due Date" value={dueItems.length ? fmtDate(dueItems.sort((a, b) => a.due.localeCompare(b.due))[0].due).slice(0, 6) : "—"} hint="Late fee ₹100 / week" icon={Clock} tone="amber" />
      </div>

      <Panel className="p-5">
        <div className="flex items-center justify-between mb-2 text-xs">
          <span className="text-[#1F1E1D]">Payment progress</span>
          <span className="text-[#8E8A80]">
            {inr(paid)} of {inr(total)} ({Math.round((paid / total) * 100)}%)
          </span>
        </div>
        <ProgressBar value={(paid / total) * 100} tone="green" className="h-2" />
      </Panel>

      <Chips
        value={tab}
        onChange={setTab}
        options={[
          { value: "all", label: "All Fees", count: counts.all },
          { value: "due", label: "Pending / Overdue", count: counts.due },
          { value: "paid", label: "Paid", count: counts.Paid },
        ]}
      />

      <Panel className="overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left text-xs min-w-[720px]">
            <thead>
              <tr className="bg-[#F8F6F1] border-b border-[#ECE7DE] text-[#78746B] uppercase tracking-wider">
                <th className="py-2.5 px-4">Fee Head</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Due Date</th>
                <th className="py-2.5 px-4 text-right">Amount</th>
                <th className="py-2.5 px-4 text-center">Status</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DE] text-[#1F1E1D]">
              {paged.map((f) => (
                <tr key={f.id} className="hover:bg-[#FAF8F4]">
                  <td className="py-3 px-4">
                    <p>{f.title}</p>
                    {f.status === "Paid" ? (
                      <p className="text-[11px] text-[#8E8A80]">
                        Paid {fmtDate(f.paidOn)} via {f.mode} • {f.receipt}
                      </p>
                    ) : (
                      <p className={`text-[11px] ${f.status === "Overdue" ? "text-rose-600" : "text-[#8E8A80]"}`}>
                        {daysFromToday(f.due) < 0 ? `${Math.abs(daysFromToday(f.due))} days overdue` : `Due in ${daysFromToday(f.due)} days`}
                      </p>
                    )}
                  </td>
                  <td className="py-3 px-4"><Pill tone="outline">{f.category}</Pill></td>
                  <td className="py-3 px-4 text-[#6E6A60]">{fmtDate(f.due)}</td>
                  <td className="py-3 px-4 text-right font-medium">{inr(f.amount)}</td>
                  <td className="py-3 px-4 text-center"><Pill tone={TONE[f.status]}>{f.status}</Pill></td>
                  <td className="py-3 px-4 text-right">
                    {f.status === "Paid" ? (
                      <button onClick={() => downloadReceipt(f)} className="inline-flex items-center gap-1 text-[#1F1E1D] hover:text-[#B45309] cursor-pointer">
                        <Download size={13} /> Receipt
                      </button>
                    ) : (
                      <Button onClick={() => setPayFor([f.id])} className={btnPrimary + " h-7 px-3"}>
                        Pay Now
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pager embedded page={page} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} noun="fee records" />
      </Panel>

      <Dialog open={!!payFor} onOpenChange={(o) => !o && setPayFor(null)}>
        <DialogContent className="sm:max-w-[480px] max-h-[90vh] overflow-y-auto rounded-3xl border-[#ECE7DE] bg-white">
          <DialogHeader>
            <DialogTitle className="text-base font-normal text-[#1F1E1D] flex items-center gap-2">
              <Receipt size={18} className="text-[#F5A623]" /> Confirm Payment
            </DialogTitle>
            <DialogDescription className="text-xs text-[#8E8A80]">Secure demo checkout — no real transaction is made.</DialogDescription>
          </DialogHeader>

          <div className="rounded-xl border border-[#ECE7DE] bg-[#FBF9F4] divide-y divide-[#ECE7DE] text-xs">
            {payItems.map((f) => (
              <div key={f.id} className="flex items-center justify-between px-3 py-2.5 gap-3">
                <span className="text-[#1F1E1D] truncate">{f.title}</span>
                <span className="text-[#1F1E1D] shrink-0">{inr(f.amount)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-3 py-3 bg-[#F3EFE6] rounded-b-xl">
              <span className="text-[#1F1E1D] font-medium">Total payable</span>
              <span className="text-base font-medium text-[#1F1E1D]">{inr(payTotal)}</span>
            </div>
          </div>

          <div className="space-y-2">
            {METHODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  method === m.id ? "border-[#1F1E1D] bg-[#FBF9F4]" : "border-[#ECE7DE] hover:bg-[#FBF9F4]"
                }`}
              >
                <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${method === m.id ? "bg-[#1F1E1D] text-[#F5A623]" : "bg-[#EFECE5] text-[#1F1E1D]"}`}>
                  <m.icon size={16} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#1F1E1D]">{m.label}</span>
                  <span className="block text-[11px] text-[#8E8A80]">{m.desc}</span>
                </span>
                <span className={`w-4 h-4 rounded-full border-2 ${method === m.id ? "border-[#1F1E1D] bg-[#F5A623]" : "border-[#D8D2C5]"}`} />
              </button>
            ))}
          </div>

          <DialogFooter>
            <Button onClick={() => setPayFor(null)} className={btnOutline}>Cancel</Button>
            <Button onClick={confirmPay} className={btnPrimary}>Pay {inr(payTotal)}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </StudentLayout>
  );
}
