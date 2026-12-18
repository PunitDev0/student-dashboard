"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Cake,
  Droplet,
  Home,
  Bus,
  GraduationCap,
  Pencil,
  CheckCircle2,
  IdCard,
  Users,
  Award,
} from "lucide-react";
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
import { Panel, PageHeader, Pill, Field, inputCls, btnPrimary, btnOutline } from "@/components/student/ui-kit";
import { STUDENT, attendanceSummary } from "@/lib/student-data";


function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <span className="w-8 h-8 rounded-xl bg-[#EFECE5] flex items-center justify-center shrink-0">
        <Icon size={14} className="text-[#1F1E1D]" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] text-[#8E8A80]">{label}</p>
        <p className="text-xs text-[#1F1E1D] mt-0.5 break-words">{value}</p>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  const att = attendanceSummary();
  const [contact, setContact] = useState({ phone: STUDENT.phone, email: STUDENT.email, address: STUDENT.address });
  const [draft, setDraft] = useState(contact);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");

  const save = (e) => {
    e.preventDefault();
    setContact(draft);
    setOpen(false);
    setToast("Contact details updated. Changes will reflect after school verification.");
    setTimeout(() => setToast(""), 3500);
  };

  return (
    <StudentLayout>
      <PageHeader
        badge="Student Profile"
        icon={User}
        title="My Profile"
        subtitle="Personal details, guardians, class information and transport"
        actions={
          <Button
            onClick={() => {
              setDraft(contact);
              setOpen(true);
            }}
            className={btnOutline}
          >
            <Pencil size={13} /> Edit Contact Details
          </Button>
        }
      />

      {toast && (
        <div className="p-3 bg-[#E8F5E9] text-[#2D6A4F] text-xs rounded-xl border border-[#C8E6C9] flex items-center gap-2">
          <CheckCircle2 size={14} /> {toast}
        </div>
      )}

      <Panel className="p-5 sm:p-7 rounded-3xl">
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <div className="w-24 h-24 rounded-3xl bg-[#1F1E1D] text-[#F5A623] flex items-center justify-center text-4xl font-medium shrink-0">
            {STUDENT.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h2 className="text-xl sm:text-2xl font-medium text-[#1F1E1D]">{STUDENT.name}</h2>
              <Pill tone="green">Active Student</Pill>
            </div>
            <p className="text-xs sm:text-sm text-[#8E8A80]">
              {STUDENT.className} – Section {STUDENT.section} • Roll No #{STUDENT.rollNo} • {STUDENT.admissionNo}
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Pill tone="amber">{STUDENT.house}</Pill>
              <Pill tone="sand">Session {STUDENT.academicYear}</Pill>
              <Pill tone="outline">Class Teacher: {STUDENT.classTeacher}</Pill>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
            {[
              { label: "CGPA", value: STUDENT.cgpa },
              { label: "Rank", value: `#${STUDENT.rank}` },
              { label: "Attendance", value: `${att.percent}%` },
            ].map((s) => (
              <div key={s.label} className="text-center px-4 py-3 rounded-2xl bg-[#FBF9F4] border border-[#ECE7DE]">
                <p className="text-lg font-medium text-[#1F1E1D]">{s.value}</p>
                <p className="text-[11px] text-[#8E8A80]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <Panel className="p-5">
          <h3 className="text-sm font-medium text-[#1F1E1D] mb-2 flex items-center gap-2">
            <User size={15} className="text-[#F5A623]" /> Personal Information
          </h3>
          <div className="divide-y divide-[#ECE7DE]">
            <InfoRow icon={Cake} label="Date of Birth" value={`${STUDENT.dob} • ${STUDENT.gender}`} />
            <InfoRow icon={Droplet} label="Blood Group" value={STUDENT.bloodGroup} />
            <InfoRow icon={Phone} label="Phone" value={contact.phone} />
            <InfoRow icon={Mail} label="Email" value={contact.email} />
            <InfoRow icon={MapPin} label="Address" value={contact.address} />
          </div>
        </Panel>

        <Panel className="p-5">
          <h3 className="text-sm font-medium text-[#1F1E1D] mb-2 flex items-center gap-2">
            <GraduationCap size={15} className="text-[#F5A623]" /> Academic Details
          </h3>
          <div className="divide-y divide-[#ECE7DE]">
            <InfoRow icon={IdCard} label="Admission No." value={STUDENT.admissionNo} />
            <InfoRow icon={Home} label="Class & Room" value={`${STUDENT.className} – ${STUDENT.section} • ${STUDENT.room}`} />
            <InfoRow icon={Users} label="Class Teacher" value={STUDENT.classTeacher} />
            <InfoRow icon={Award} label="House" value={STUDENT.house} />
            <InfoRow icon={Bus} label="Transport" value={`${STUDENT.transport.route} • Bus ${STUDENT.transport.bus}`} />
          </div>
        </Panel>

        <div className="space-y-4 min-w-0">
          <Panel className="p-5">
            <h3 className="text-sm font-medium text-[#1F1E1D] mb-3 flex items-center gap-2">
              <Users size={15} className="text-[#F5A623]" /> Parents / Guardians
            </h3>
            <div className="space-y-3">
              {STUDENT.guardians.map((g) => (
                <div key={g.name} className="p-3.5 rounded-2xl bg-[#FBF9F4] border border-[#ECE7DE]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#1F1E1D]">{g.name}</span>
                    <Pill tone="outline">{g.relation}</Pill>
                  </div>
                  <p className="text-[11px] text-[#8E8A80]">{g.occupation}</p>
                  <p className="text-[11px] text-[#6E6A60] mt-1 flex items-center gap-1"><Phone size={11} /> {g.phone}</p>
                  <p className="text-[11px] text-[#6E6A60] flex items-center gap-1 break-all"><Mail size={11} /> {g.email}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-5 bg-[#1F1E1D] border-[#1F1E1D] text-white">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-white/60">Student ID Card</span>
              <GraduationCap size={18} className="text-[#F5A623]" />
            </div>
            <p className="text-base">{STUDENT.name}</p>
            <p className="text-[11px] text-white/60">{STUDENT.className} – {STUDENT.section} • Roll #{STUDENT.rollNo}</p>
            <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-[11px]">
              <span className="text-[#F5A623]">{STUDENT.admissionNo}</span>
              <span className="text-white/60">Valid {STUDENT.academicYear}</span>
            </div>
          </Panel>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[480px] rounded-3xl border-[#ECE7DE] bg-white">
          <DialogHeader>
            <DialogTitle className="text-base font-normal text-[#1F1E1D]">Edit Contact Details</DialogTitle>
            <DialogDescription className="text-xs text-[#8E8A80]">Name, class and admission details can only be changed by the school office.</DialogDescription>
          </DialogHeader>
          <form onSubmit={save} className="space-y-3">
            <Field label="Phone">
              <input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} className={inputCls} required />
            </Field>
            <Field label="Email">
              <input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className={inputCls} required />
            </Field>
            <Field label="Address">
              <textarea rows={2} value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} className={inputCls + " h-auto py-2 resize-none"} required />
            </Field>
            <DialogFooter>
              <Button type="button" onClick={() => setOpen(false)} className={btnOutline}>Cancel</Button>
              <Button type="submit" className={btnPrimary}>Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </StudentLayout>
  );
}
