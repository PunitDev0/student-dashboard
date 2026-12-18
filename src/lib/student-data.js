// ─────────────────────────────────────────────────────────────
//  Student Portal data.
//  The values below are the DEMO data (used by "Demo access"). After a real login,
//  StudentDataGate calls applyOverview() with /api/students/portal/overview and every
//  exported `let` below is replaced with the student's real data (live bindings,
//  so pages keep importing the same names).
// ─────────────────────────────────────────────────────────────

// Set by applyOverview(): { "YYYY-MM-DD": { status, note } } for marked days.
let LIVE_ATTENDANCE = null;

export let TODAY_ISO = "2026-11-23"; // Monday
export let DEMO_NOW_MIN = 10 * 60 + 50; // 10:50 AM (Period 4 in progress)
export let SESSION_START_ISO = "2026-08-03";

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTHS_FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const WEEKDAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// ── helpers ──────────────────────────────────────────────────
export function fmtDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${MONTHS_SHORT[m - 1]} ${y}`;
}
export function fmtShort(iso) {
  const [, m, d] = iso.split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${MONTHS_SHORT[m - 1]}`;
}
function utc(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}
export function daysFromToday(iso) {
  return Math.round((utc(iso) - utc(TODAY_ISO)) / 86400000);
}
export function dayOfWeek(iso) {
  return new Date(utc(iso)).getUTCDay();
}
export function isoOf(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
export function toMin(t) {
  const [time, ap] = t.split(" ");
  let [h, m] = time.split(":").map(Number);
  if (ap === "PM" && h !== 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;
  return h * 60 + m;
}
export function inr(n) {
  const s = String(Math.round(n));
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3;
  return `₹${grouped}`;
}
export function gradeOf(pct) {
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  return "D";
}

// ── student profile ──────────────────────────────────────────
export let STUDENT = {
  name: "Aarav Sharma",
  firstName: "Aarav",
  rollNo: "02",
  admissionNo: "ADM-2021-0142",
  className: "Grade 10",
  section: "A",
  classTeacher: "Dr. Sarah Jenkins",
  room: "Room 201",
  academicYear: "2026-2027",
  email: "aarav.sharma@schoolerp.edu",
  phone: "+91 98765 43210",
  dob: "14 May 2010",
  gender: "Male",
  bloodGroup: "O+",
  house: "Tagore House (Blue)",
  address: "B-42, Shanti Vihar, Sector 12, New Delhi - 110075",
  cgpa: "9.2",
  rank: 3,
  classSize: 38,
  guardians: [
    { name: "Mr. Rajesh Sharma", relation: "Father", phone: "+91 98765 11111", email: "rajesh.sharma@gmail.com", occupation: "Chartered Accountant" },
    { name: "Mrs. Kavita Sharma", relation: "Mother", phone: "+91 98765 11112", email: "kavita.sharma@gmail.com", occupation: "School Principal" },
  ],
  transport: { route: "Route 7 – Dwarka Sector 12", bus: "DL-1PC-4521", pickup: "07:05 AM", driver: "Mr. Harpal Singh" },
};

// ── subjects ─────────────────────────────────────────────────
export let SUBJECTS = {
  Mathematics: { teacher: "Dr. Sarah Jenkins", room: "Room 201", bg: "#F1EEE7", fg: "#1F1E1D", dot: "#1F1E1D" },
  Physics: { teacher: "Mr. Vikram Joshi", room: "Physics Lab", bg: "#FEF5E7", fg: "#B45309", dot: "#F5A623" },
  English: { teacher: "Ms. Emily Davis", room: "Room 201", bg: "#E8F5E9", fg: "#2D6A4F", dot: "#2D6A4F" },
  Chemistry: { teacher: "Dr. Meenakshi Sundaram", room: "Chemistry Lab", bg: "#FBEAE3", fg: "#B4452A", dot: "#D9663F" },
  Biology: { teacher: "Mrs. Lisa Anderson", room: "Bio Lab", bg: "#E6F0F2", fg: "#2F6B78", dot: "#4A8FA0" },
  Hindi: { teacher: "Mrs. Sunita Rao", room: "Room 201", bg: "#F4EAF3", fg: "#7A3E77", dot: "#A862A4" },
  "Computer Science": { teacher: "Mr. Arjun Menon", room: "Computer Lab", bg: "#EAEDF7", fg: "#3F4A8A", dot: "#6573C2" },
  "Social Science": { teacher: "Mr. Rahul Verma", room: "Room 201", bg: "#F6EFE0", fg: "#8A6A1F", dot: "#C9A24B" },
  "Physical Education": { teacher: "Coach Ravi Kumar", room: "Sports Ground", bg: "#E9F4E4", fg: "#4B7A2C", dot: "#79A94F" },
  "Art & Music": { teacher: "Ms. Neha Kapoor", room: "Art Studio", bg: "#FBE9F0", fg: "#A03A63", dot: "#D0678F" },
  "Library & Club": { teacher: "Mrs. Rekha Iyer", room: "Library", bg: "#EFECE5", fg: "#6E6A60", dot: "#9E9A90" },
};
export function subjectMeta(name) {
  return SUBJECTS[name] || { teacher: "Faculty", room: "Classroom", bg: "#EFECE5", fg: "#6E6A60", dot: "#9E9A90" };
}

// ── timetable ────────────────────────────────────────────────
export let PERIODS = [
  { id: 1, label: "Period 1", start: "08:00 AM", end: "08:45 AM" },
  { id: 2, label: "Period 2", start: "08:45 AM", end: "09:30 AM" },
  { id: 3, label: "Period 3", start: "09:30 AM", end: "10:15 AM" },
  { id: "break", label: "Morning Recess", start: "10:15 AM", end: "10:35 AM" },
  { id: 4, label: "Period 4", start: "10:35 AM", end: "11:20 AM" },
  { id: 5, label: "Period 5", start: "11:20 AM", end: "12:05 PM" },
  { id: 6, label: "Period 6", start: "12:05 PM", end: "12:50 PM" },
];

export let WEEK = {
  Monday: { 1: "Mathematics", 2: "Physics", 3: "English", 4: "Chemistry", 5: "Hindi", 6: "Computer Science" },
  Tuesday: { 1: "English", 2: "Mathematics", 3: "Biology", 4: "Social Science", 5: "Physics", 6: "Hindi" },
  Wednesday: { 1: "Chemistry", 2: "Mathematics", 3: "Computer Science", 4: "English", 5: "Biology", 6: "Physical Education" },
  Thursday: { 1: "Physics", 2: "Social Science", 3: "Mathematics", 4: "Hindi", 5: "Chemistry", 6: "English" },
  Friday: { 1: "Mathematics", 2: "Biology", 3: "English", 4: "Computer Science", 5: "Social Science", 6: "Library & Club" },
  Saturday: { 1: "Mathematics", 2: "Art & Music", 3: "Hindi" },
};

// ── attendance ───────────────────────────────────────────────
let ABSENT = {
  "2026-08-18": "Viral fever",
  "2026-09-07": "Family function",
  "2026-09-23": "Medical appointment",
  "2026-10-13": "Fever and cold",
  "2026-10-14": "Fever and cold",
  "2026-11-05": "Viral fever – medical certificate submitted",
  "2026-11-17": "Family function (outstation)",
};
let LATE = {
  "2026-08-26": "Bus delay",
  "2026-09-16": "Bus delay near Ring Road",
  "2026-10-06": "Heavy traffic",
  "2026-10-27": "Metro signal failure",
  "2026-11-03": "Bus delay",
  "2026-11-19": "Bus delay near Ring Road",
};
export let HOLIDAYS = {
  "2026-08-15": "Independence Day",
  "2026-09-05": "Teachers' Day",
  "2026-10-02": "Gandhi Jayanti",
  "2026-10-20": "Dussehra",
  "2026-11-09": "Diwali Break",
  "2026-11-10": "Diwali Break",
  "2026-11-11": "Diwali Break",
  "2026-11-14": "Children's Day",
};

// returns { status: present|absent|late|holiday|weekend|upcoming|none, note }
export function dayStatus(iso) {
  if (iso < SESSION_START_ISO) return { status: "none", note: "" };
  if (dayOfWeek(iso) === 0) return { status: "weekend", note: "Sunday" };
  if (HOLIDAYS[iso]) return { status: "holiday", note: HOLIDAYS[iso] };
  if (iso > TODAY_ISO) return { status: "upcoming", note: "" };
  // Live data: only days a teacher actually marked count.
  if (LIVE_ATTENDANCE) return LIVE_ATTENDANCE[iso] || { status: "none", note: "" };
  if (ABSENT[iso]) return { status: "absent", note: ABSENT[iso] };
  if (LATE[iso]) return { status: "late", note: LATE[iso] };
  return { status: "present", note: "" };
}

export function attendanceRecords() {
  // every working day from session start to today (oldest → newest)
  const out = [];
  let cur = utc(SESSION_START_ISO);
  const end = utc(TODAY_ISO);
  while (cur <= end) {
    const dt = new Date(cur);
    const iso = isoOf(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
    const s = dayStatus(iso);
    if (s.status !== "weekend" && s.status !== "none") out.push({ date: iso, ...s });
    cur += 86400000;
  }
  return out;
}

export function attendanceSummary() {
  const recs = attendanceRecords().filter((r) => r.status !== "holiday");
  const present = recs.filter((r) => r.status === "present").length;
  const late = recs.filter((r) => r.status === "late").length;
  const absent = recs.filter((r) => r.status === "absent").length;
  const total = recs.length;
  const percent = total ? Math.round(((present + late) / total) * 1000) / 10 : 0;
  return { total, present, late, absent, percent };
}

export function monthlyAttendance() {
  const map = {};
  attendanceRecords()
    .filter((r) => r.status !== "holiday")
    .forEach((r) => {
      const key = r.date.slice(0, 7);
      map[key] = map[key] || { present: 0, late: 0, absent: 0, total: 0 };
      map[key][r.status] += 1;
      map[key].total += 1;
    });
  return Object.entries(map).map(([key, v]) => {
    const m = Number(key.split("-")[1]) - 1;
    return { month: MONTHS_SHORT[m], percent: Math.round(((v.present + v.late) / v.total) * 100), ...v };
  });
}

export let SUBJECT_ATTENDANCE = [
  { subject: "Mathematics", held: 74, attended: 71 },
  { subject: "Physics", held: 58, attended: 54 },
  { subject: "English", held: 70, attended: 66 },
  { subject: "Chemistry", held: 56, attended: 49 },
  { subject: "Biology", held: 42, attended: 38 },
  { subject: "Hindi", held: 52, attended: 47 },
  { subject: "Computer Science", held: 40, attended: 38 },
  { subject: "Social Science", held: 44, attended: 36 },
];

export let INITIAL_LEAVES = [
  { id: "lv-3", type: "Medical", from: "2026-11-05", to: "2026-11-05", reason: "Viral fever – doctor advised rest", status: "Approved", appliedOn: "2026-11-05", approver: "Dr. Sarah Jenkins" },
  { id: "lv-2", type: "Family Function", from: "2026-11-17", to: "2026-11-17", reason: "Cousin's wedding (outstation travel)", status: "Approved", appliedOn: "2026-11-12", approver: "Dr. Sarah Jenkins" },
  { id: "lv-1", type: "Medical", from: "2026-10-13", to: "2026-10-14", reason: "Fever and cold", status: "Approved", appliedOn: "2026-10-13", approver: "Dr. Sarah Jenkins" },
  { id: "lv-0", type: "Personal", from: "2026-09-23", to: "2026-09-23", reason: "Medical appointment", status: "Approved", appliedOn: "2026-09-21", approver: "Dr. Sarah Jenkins" },
];

// ── assignments ──────────────────────────────────────────────
export let INITIAL_ASSIGNMENTS = [
  { id: "a1", title: "Trigonometric Identities HW #4", subject: "Mathematics", description: "Solve problems 1 to 15 from Chapter 8 NCERT textbook. Focus on Pythagorean identities and reciprocal relations.", assignedOn: "2026-11-20", dueDate: "2026-11-27", maxMarks: 20, status: "pending", attachment: "Chapter8_Trig_Identities_HW4.pdf" },
  { id: "a2", title: "Newton's Laws – Numerical Worksheet", subject: "Physics", description: "Complete the numerical problems on force, momentum and friction (Worksheet 6, Q1–Q12).", assignedOn: "2026-11-19", dueDate: "2026-11-25", maxMarks: 25, status: "pending", attachment: "Physics_Worksheet_6.pdf" },
  { id: "a3", title: "Essay: Role of Technology in Education", subject: "English", description: "Write a 400-word formal essay with introduction, two arguments, and a conclusion.", assignedOn: "2026-11-16", dueDate: "2026-11-21", maxMarks: 20, status: "overdue", attachment: "Essay_Guidelines.pdf" },
  { id: "a4", title: "Periodic Table Trends Chart", subject: "Chemistry", description: "Prepare a chart showing atomic radius, ionisation enthalpy and electronegativity trends.", assignedOn: "2026-11-15", dueDate: "2026-11-24", maxMarks: 20, status: "submitted", submittedOn: "2026-11-22", attachment: "Periodic_Trends_Brief.pdf", submissionFile: "periodic_chart_aarav.pdf" },
  { id: "a5", title: "Life Processes – Diagram Practice", subject: "Biology", description: "Draw and label the human digestive system and excretory system.", assignedOn: "2026-11-10", dueDate: "2026-11-18", maxMarks: 15, status: "graded", submittedOn: "2026-11-17", marks: 14, feedback: "Excellent labelling and neatness. Add function notes next time.", attachment: "Life_Processes.pdf", submissionFile: "life_processes_diagrams.pdf" },
  { id: "a6", title: "Python: Loops & Functions Lab", subject: "Computer Science", description: "Write programs for pattern printing, prime numbers and factorial using functions.", assignedOn: "2026-11-12", dueDate: "2026-11-19", maxMarks: 30, status: "graded", submittedOn: "2026-11-18", marks: 28, feedback: "Clean code. Remember to add docstrings.", attachment: "Python_Lab_5.pdf", submissionFile: "lab5_aarav.py" },
  { id: "a7", title: "Hindi Vyakaran – Sandhi & Samas", subject: "Hindi", description: "Worksheet exercises 3 and 4 from Vyakaran book, page 62–64.", assignedOn: "2026-11-11", dueDate: "2026-11-17", maxMarks: 20, status: "graded", submittedOn: "2026-11-16", marks: 17, feedback: "अच्छा प्रयास। समास-विग्रह पर और अभ्यास करें।", attachment: "Vyakaran_Ex.pdf", submissionFile: "vyakaran_aarav.pdf" },
  { id: "a8", title: "Nationalism in India – Map Work", subject: "Social Science", description: "Mark and label major centres of the Non-Cooperation Movement on the outline map.", assignedOn: "2026-11-09", dueDate: "2026-11-16", maxMarks: 15, status: "graded", submittedOn: "2026-11-15", marks: 12, feedback: "Two locations misplaced. Revise the map from atlas.", attachment: "Outline_Map.pdf", submissionFile: "mapwork_aarav.pdf" },
  { id: "a9", title: "Coordinate Geometry – Section Formula", subject: "Mathematics", description: "Solve problems 1 to 12 from NCERT exemplar on collinearity and ratio division.", assignedOn: "2026-11-23", dueDate: "2026-12-02", maxMarks: 20, status: "pending", attachment: "Coord_Geometry_Ex7.1.pdf" },
  { id: "a10", title: "Light – Reflection & Refraction Lab Report", subject: "Physics", description: "Submit the lab report for the concave mirror and glass slab experiments with observation tables.", assignedOn: "2026-11-05", dueDate: "2026-11-13", maxMarks: 30, status: "graded", submittedOn: "2026-11-12", marks: 27, feedback: "Great observation tables; error analysis was brief.", attachment: "Lab_Report_Format.pdf", submissionFile: "light_lab_report.pdf" },
  { id: "a11", title: "Reading Log: 'The Diary of a Young Girl'", subject: "English", description: "Submit chapter-wise reading notes for chapters 1 to 5 with one reflective paragraph.", assignedOn: "2026-11-04", dueDate: "2026-11-12", maxMarks: 20, status: "graded", submittedOn: "2026-11-11", marks: 18, feedback: "Thoughtful reflection and good vocabulary.", attachment: "Reading_Log.pdf", submissionFile: "reading_log_aarav.docx" },
  { id: "a12", title: "Mid-Term Revision Sheet – Algebra", subject: "Mathematics", description: "Attempt the self-assessment revision sheet before the mid-term begins.", assignedOn: "2026-11-22", dueDate: "2026-11-26", maxMarks: 10, status: "pending", attachment: "Algebra_Revision_Sheet.pdf" },
];

// ── exams ────────────────────────────────────────────────────
export let UPCOMING_EXAMS = [
  { id: "e1", name: "Mid-Term Examination", subject: "Mathematics", date: "2026-11-28", time: "09:00 AM – 12:00 PM", room: "Exam Hall A", maxMarks: 80, syllabus: "Real Numbers, Polynomials, Quadratic Equations, Trigonometry, Coordinate Geometry" },
  { id: "e2", name: "Mid-Term Examination", subject: "Physics", date: "2026-11-30", time: "09:00 AM – 11:30 AM", room: "Exam Hall A", maxMarks: 80, syllabus: "Light, Human Eye, Electricity, Magnetic Effects of Current" },
  { id: "e3", name: "Mid-Term Examination", subject: "English", date: "2026-12-01", time: "09:00 AM – 12:00 PM", room: "Exam Hall B", maxMarks: 80, syllabus: "Reading, Writing Skills, Grammar, First Flight (Ch. 1–6), Footprints Without Feet (Ch. 1–5)" },
  { id: "e4", name: "Mid-Term Examination", subject: "Chemistry", date: "2026-12-02", time: "09:00 AM – 11:30 AM", room: "Exam Hall A", maxMarks: 80, syllabus: "Chemical Reactions, Acids Bases & Salts, Metals & Non-metals, Carbon Compounds" },
  { id: "e5", name: "Mid-Term Examination", subject: "Hindi", date: "2026-12-03", time: "09:00 AM – 12:00 PM", room: "Exam Hall B", maxMarks: 80, syllabus: "Kshitij (Ch. 1–8), Kritika (Ch. 1–3), Vyakaran, Lekhan" },
  { id: "e6", name: "Mid-Term Examination", subject: "Social Science", date: "2026-12-04", time: "09:00 AM – 12:00 PM", room: "Exam Hall A", maxMarks: 80, syllabus: "Nationalism in India, Resources & Development, Federalism, Money & Credit" },
  { id: "e7", name: "Mid-Term Examination", subject: "Biology", date: "2026-12-05", time: "09:00 AM – 11:30 AM", room: "Exam Hall B", maxMarks: 80, syllabus: "Life Processes, Control & Coordination, How Do Organisms Reproduce" },
  { id: "e8", name: "Practical Examination", subject: "Computer Science", date: "2026-12-07", time: "10:00 AM – 12:00 PM", room: "Computer Lab", maxMarks: 30, syllabus: "Python programs, SQL queries, viva voce" },
];

export let RESULTS = [
  // Unit Test 1 (Aug)
  { id: "r1", exam: "Unit Test 1", subject: "Mathematics", date: "2026-08-24", max: 40, obtained: 37, avg: 29, highest: 39 },
  { id: "r2", exam: "Unit Test 1", subject: "Physics", date: "2026-08-25", max: 40, obtained: 34, avg: 27, highest: 38 },
  { id: "r3", exam: "Unit Test 1", subject: "English", date: "2026-08-26", max: 40, obtained: 33, avg: 28, highest: 37 },
  { id: "r4", exam: "Unit Test 1", subject: "Chemistry", date: "2026-08-27", max: 40, obtained: 32, avg: 26, highest: 36 },
  { id: "r5", exam: "Unit Test 1", subject: "Hindi", date: "2026-08-28", max: 40, obtained: 35, avg: 29, highest: 38 },
  { id: "r6", exam: "Unit Test 1", subject: "Social Science", date: "2026-08-29", max: 40, obtained: 31, avg: 27, highest: 36 },
  // Unit Test 2 (Oct)
  { id: "r7", exam: "Unit Test 2", subject: "Mathematics", date: "2026-10-05", max: 40, obtained: 38, avg: 30, highest: 40 },
  { id: "r8", exam: "Unit Test 2", subject: "Physics", date: "2026-10-06", max: 40, obtained: 36, avg: 28, highest: 39 },
  { id: "r9", exam: "Unit Test 2", subject: "English", date: "2026-10-07", max: 40, obtained: 35, avg: 29, highest: 38 },
  { id: "r10", exam: "Unit Test 2", subject: "Chemistry", date: "2026-10-08", max: 40, obtained: 34, avg: 27, highest: 37 },
  { id: "r11", exam: "Unit Test 2", subject: "Hindi", date: "2026-10-09", max: 40, obtained: 36, avg: 30, highest: 39 },
  { id: "r12", exam: "Unit Test 2", subject: "Social Science", date: "2026-10-10", max: 40, obtained: 33, avg: 28, highest: 37 },
];

export let EXAM_SUMMARY = [
  { exam: "Unit Test 1", rank: 4 },
  { exam: "Unit Test 2", rank: 3 },
];

export let PERFORMANCE_TREND = [
  { name: "Annual '25", percent: 87, avg: 71 },
  { name: "Half-Yearly '25", percent: 89, avg: 72 },
  { name: "Unit Test 1", percent: 84, avg: 69 },
  { name: "Unit Test 2", percent: 88, avg: 71 },
  { name: "Mock (Nov)", percent: 91, avg: 72 },
];

// ── fees ─────────────────────────────────────────────────────
export let INITIAL_FEES = [
  { id: "f1", title: "Annual & Admission Charges", category: "Annual", due: "2026-04-10", amount: 12000, status: "Paid", paidOn: "2026-04-06", receipt: "RCP-26-00418", mode: "Net Banking" },
  { id: "f2", title: "Tuition Fee – Q1 (Apr–Jun)", category: "Tuition", due: "2026-04-10", amount: 24000, status: "Paid", paidOn: "2026-04-06", receipt: "RCP-26-00419", mode: "Net Banking" },
  { id: "f3", title: "Transport Fee – Q1", category: "Transport", due: "2026-04-10", amount: 6000, status: "Paid", paidOn: "2026-04-06", receipt: "RCP-26-00420", mode: "Net Banking" },
  { id: "f4", title: "Tuition Fee – Q2 (Jul–Sep)", category: "Tuition", due: "2026-07-10", amount: 24000, status: "Paid", paidOn: "2026-07-08", receipt: "RCP-26-01102", mode: "UPI" },
  { id: "f5", title: "Transport Fee – Q2", category: "Transport", due: "2026-07-10", amount: 6000, status: "Paid", paidOn: "2026-07-08", receipt: "RCP-26-01103", mode: "UPI" },
  { id: "f6", title: "Sports & Activity Fee", category: "Activity", due: "2026-08-20", amount: 2000, status: "Paid", paidOn: "2026-08-18", receipt: "RCP-26-01488", mode: "Card" },
  { id: "f7", title: "Science Lab Fee", category: "Lab", due: "2026-11-10", amount: 3500, status: "Overdue" },
  { id: "f8", title: "Mid-Term Examination Fee", category: "Exam", due: "2026-11-25", amount: 1500, status: "Pending" },
  { id: "f9", title: "Tuition Fee – Q3 (Oct–Dec)", category: "Tuition", due: "2026-11-30", amount: 24000, status: "Pending" },
  { id: "f10", title: "Transport Fee – Q3", category: "Transport", due: "2026-11-30", amount: 6000, status: "Pending" },
];

// ── library ──────────────────────────────────────────────────
export let ISSUED_BOOKS = [
  { id: "b1", title: "Mathematics Exemplar Problems – Class X", author: "NCERT", issued: "2026-11-10", due: "2026-11-24" },
  { id: "b2", title: "The Diary of a Young Girl", author: "Anne Frank", issued: "2026-11-02", due: "2026-11-30" },
  { id: "b3", title: "Wings of Fire", author: "A. P. J. Abdul Kalam", issued: "2026-11-15", due: "2026-11-29" },
];

export let INITIAL_CATALOG = [
  { id: "c1", title: "Concepts of Physics – Vol. 1", author: "H. C. Verma", category: "Science", available: 4 },
  { id: "c2", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", available: 2 },
  { id: "c3", title: "Malgudi Days", author: "R. K. Narayan", category: "Fiction", available: 5 },
  { id: "c4", title: "Discovery of India", author: "Jawaharlal Nehru", category: "History", available: 1 },
  { id: "c5", title: "Python Crash Course", author: "Eric Matthes", category: "Computers", available: 3 },
  { id: "c6", title: "RD Sharma – Mathematics X", author: "R. D. Sharma", category: "Mathematics", available: 6 },
  { id: "c7", title: "Gitanjali", author: "Rabindranath Tagore", category: "Poetry", available: 2 },
  { id: "c8", title: "Organic Chemistry Made Easy", author: "O. P. Tandon", category: "Science", available: 0 },
  { id: "c9", title: "Godaan", author: "Munshi Premchand", category: "Fiction", available: 3 },
  { id: "c10", title: "Atomic Habits", author: "James Clear", category: "Self-Help", available: 4 },
  { id: "c11", title: "India After Gandhi", author: "Ramachandra Guha", category: "History", available: 1 },
  { id: "c12", title: "Algorithms Unlocked", author: "Thomas H. Cormen", category: "Computers", available: 2 },
  { id: "c13", title: "Biology Illustrated – Human Body", author: "DK Publishing", category: "Science", available: 3 },
  { id: "c14", title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", available: 5 },
];

export let BOOK_HISTORY = [
  { id: "h1", title: "Ignited Minds", author: "A. P. J. Abdul Kalam", issued: "2026-10-12", returned: "2026-10-25", fine: 0 },
  { id: "h2", title: "Oliver Twist", author: "Charles Dickens", issued: "2026-09-18", returned: "2026-10-05", fine: 0 },
  { id: "h3", title: "Science Experiments for Young Minds", author: "Robert Winston", issued: "2026-09-01", returned: "2026-09-20", fine: 20 },
  { id: "h4", title: "Panchatantra Tales", author: "Vishnu Sharma", issued: "2026-08-14", returned: "2026-08-28", fine: 0 },
  { id: "h5", title: "Fundamentals of Computers", author: "Rajaraman V.", issued: "2026-08-05", returned: "2026-08-19", fine: 0 },
  { id: "h6", title: "Treasure Island", author: "R. L. Stevenson", issued: "2026-07-20", returned: "2026-08-03", fine: 0 },
];

// ── notices & messages ───────────────────────────────────────
export let NOTICES = [
  { id: "n1", title: "Mid-Term Examination Date Sheet Released", category: "Exam", priority: "high", date: "2026-11-21", from: "Examination Cell", body: "The mid-term examination for Grades 9–12 begins on 28 November 2026. The detailed date sheet and syllabus are available in the Exams section. Students must carry their admit card and school ID." },
  { id: "n2", title: "Fee Reminder: Q3 Tuition & Transport Fee", category: "Fee", priority: "high", date: "2026-11-20", from: "Accounts Office", body: "Quarter-3 tuition and transport fee are due by 30 November 2026. Please pay online through the Fees section to avoid a late fee of ₹100 per week." },
  { id: "n3", title: "Inter-House Science Quiz – 25 November", category: "Event", priority: "normal", date: "2026-11-19", from: "Science Department", body: "The inter-house science quiz will be held in the auditorium at 02:00 PM on 25 November. Participating students from Tagore House must report to Mr. Vikram Joshi." },
  { id: "n4", title: "Revision Classes before Mid-Term", category: "Academic", priority: "normal", date: "2026-11-18", from: "Dr. Sarah Jenkins", body: "Extra revision classes for Mathematics will be conducted on 26 and 27 November from 02:00 PM to 03:30 PM in Room 201. Attendance is recommended for all students." },
  { id: "n5", title: "Winter Uniform Mandatory from 1 December", category: "General", priority: "normal", date: "2026-11-17", from: "Administration", body: "From 1 December 2026, all students must wear the prescribed winter uniform including blazer and black shoes." },
  { id: "n6", title: "Diwali Holidays Declared (9–11 Nov)", category: "Holiday", priority: "normal", date: "2026-11-05", from: "Principal's Office", body: "School will remain closed from 9 to 11 November 2026 on account of Diwali. Classes resume on 12 November." },
  { id: "n7", title: "Parent-Teacher Meeting – 12 December", category: "Event", priority: "normal", date: "2026-11-03", from: "Administration", body: "PTM for Grade 10 will be held on 12 December 2026 between 09:00 AM and 01:00 PM. Parents are requested to attend along with the student." },
  { id: "n8", title: "Library Books Return Drive", category: "General", priority: "normal", date: "2026-10-28", from: "Library", body: "All borrowed books must be returned before the mid-term examinations. Overdue books attract a fine of ₹2 per day." },
  { id: "n9", title: "Annual Sports Day Registrations Open", category: "Event", priority: "normal", date: "2026-10-22", from: "Sports Department", body: "Students interested in track and field events should register with Coach Ravi Kumar before 5 November." },
  { id: "n10", title: "Dussehra Holiday – 20 October", category: "Holiday", priority: "normal", date: "2026-10-15", from: "Principal's Office", body: "The school will remain closed on 20 October on account of Dussehra." },
];

export let INITIAL_MESSAGES = [
  { id: "m1", from: "Dr. Sarah Jenkins", role: "Class Teacher • Mathematics", subject: "Mid-term revision plan", body: "Dear Aarav, please complete the revision sheet by Thursday and bring your doubts to the extra class on 26 November. Your recent performance in trigonometry has been excellent. Keep it up!", date: "Today, 09:15 AM", unread: true, replies: [] },
  { id: "m2", from: "Mr. Vikram Joshi", role: "Physics Teacher", subject: "Lab report feedback", body: "Your lab report on light was very detailed. For the next one please add a short error analysis paragraph. You scored 27/30.", date: "Yesterday, 04:30 PM", unread: true, replies: [] },
  { id: "m3", from: "Ms. Emily Davis", role: "English Teacher", subject: "Essay submission pending", body: "Your essay on technology in education was due on 21 November and is not yet submitted. Please submit it by tomorrow to avoid a deduction.", date: "22 Nov, 11:00 AM", unread: false, replies: [{ sender: "Me", text: "Sorry ma'am, I will submit it by tomorrow morning.", time: "22 Nov, 12:10 PM" }] },
  { id: "m4", from: "Coach Ravi Kumar", role: "Sports Teacher", subject: "Inter-house athletics selection", body: "You have been shortlisted for 100m sprint trials for Tagore House. Trials are on 27 November at 03:30 PM on the ground.", date: "20 Nov, 02:45 PM", unread: false, replies: [] },
  { id: "m5", from: "Mrs. Rekha Iyer", role: "Librarian", subject: "Book due reminder", body: "Reminder: 'Mathematics Exemplar Problems – Class X' is due on 24 November. Please return or renew it at the library desk.", date: "19 Nov, 10:20 AM", unread: false, replies: [] },
];

// ── events (calendar) ────────────────────────────────────────
export let EVENTS = [
  { date: "2026-11-25", title: "Inter-House Science Quiz", time: "02:00 PM", tone: "amber" },
  { date: "2026-11-27", title: "Mid-Term Revision Class", time: "02:00 PM", tone: "sand" },
  { date: "2026-11-28", title: "Mid-Term Exams Begin", time: "09:00 AM", tone: "dark" },
  { date: "2026-12-12", title: "Parent-Teacher Meeting", time: "09:00 AM", tone: "green" },
];

// ─────────────────────────────────────────────────────────────
//  Live data (real login)
// ─────────────────────────────────────────────────────────────
const PALETTE = [
  { bg: "#F1EEE7", fg: "#1F1E1D", dot: "#1F1E1D" },
  { bg: "#FEF5E7", fg: "#B45309", dot: "#F5A623" },
  { bg: "#E8F5E9", fg: "#2D6A4F", dot: "#2D6A4F" },
  { bg: "#FBEAE3", fg: "#B4452A", dot: "#D9663F" },
  { bg: "#E6F0F2", fg: "#2F6B78", dot: "#4A8FA0" },
  { bg: "#F4EAF3", fg: "#7A3E77", dot: "#A862A4" },
  { bg: "#EAEDF7", fg: "#3F4A8A", dot: "#6573C2" },
  { bg: "#F6EFE0", fg: "#8A6A1F", dot: "#C9A24B" },
  { bg: "#E9F4E4", fg: "#4B7A2C", dot: "#79A94F" },
  { bg: "#FBE9F0", fg: "#A03A63", dot: "#D0678F" },
];
const DAY_NAMES = { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };

const localIso = (d = new Date()) => isoOf(d.getFullYear(), d.getMonth(), d.getDate());
const isoFrom = (value) => (value ? localIso(new Date(value)) : null);

// "13:05" -> "01:05 PM"
function to12h(hhmm) {
  if (!hhmm || !/^\d{1,2}:\d{2}/.test(hhmm)) return hhmm || "";
  let [h, m] = hhmm.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ap}`;
}

export let IS_LIVE = false;

// Replace every exported data binding with the logged-in student's real data.
export function applyOverview(o) {
  IS_LIVE = true;
  const now = new Date();
  TODAY_ISO = localIso(now);
  DEMO_NOW_MIN = now.getHours() * 60 + now.getMinutes();

  const s = o.student;
  const fullName = `${s.firstName} ${s.lastName}`.trim();
  STUDENT = {
    name: fullName,
    firstName: s.firstName,
    rollNo: s.admissionNumber || "—",
    admissionNo: s.admissionNumber || "—",
    studentId: s.studentId,
    className: o.class?.name || "Not allocated",
    section: o.section?.name || "—",
    classTeacher: o.classTeacher || "Not assigned",
    room: "—",
    academicYear: o.academicYear || "—",
    email: s.email || "—",
    phone: s.phone || "—",
    dob: s.dateOfBirth ? fmtDate(isoFrom(s.dateOfBirth)) : "—",
    gender: s.gender || "—",
    bloodGroup: s.bloodGroup || "—",
    house: "—",
    address: s.address || "—",
    photo: s.photo || null,
    institution: o.institution?.name || "",
    cgpa: "—",
    rank: o.examSummary?.length ? o.examSummary[o.examSummary.length - 1].rank : "—",
    classSize: o.classSize || 0,
    guardians: [
      { name: s.father?.name || "—", relation: "Father", phone: s.father?.phone || "—", email: s.father?.email || "—", occupation: s.father?.occupation || "—" },
      { name: s.mother?.name || "—", relation: "Mother", phone: "—", email: "—", occupation: "—" },
    ],
    transport: { route: "—", bus: "—", pickup: "—", driver: "—" },
  };

  // ── timetable ──
  const slots = Array.isArray(o.scheduleConfig?.timeSlots) ? o.scheduleConfig.timeSlots : [];
  const maxPeriod = Math.max(0, ...o.timetable.map((t) => t.period));
  if (slots.length) {
    let n = 0;
    PERIODS = slots.map((slot) =>
      slot.isBreak
        ? { id: "break", label: slot.breakLabel || slot.label || "Break", start: to12h(slot.startTime), end: to12h(slot.endTime) }
        : { id: ++n, label: slot.label || `Period ${n}`, start: to12h(slot.startTime), end: to12h(slot.endTime) }
    );
  } else {
    PERIODS = [];
  }
  // Periods used in the timetable but missing from the schedule config still get a row.
  const configured = PERIODS.filter((p) => p.id !== "break").length;
  for (let p = configured + 1; p <= maxPeriod; p++) {
    PERIODS.push({ id: p, label: `Period ${p}`, start: "", end: "" });
  }
  WEEK = { Monday: {}, Tuesday: {}, Wednesday: {}, Thursday: {}, Friday: {}, Saturday: {} };
  const subjects = {};
  for (const t of o.timetable) {
    const day = DAY_NAMES[t.day];
    if (day) WEEK[day][t.period] = t.subjectName;
    if (!subjects[t.subjectName]) subjects[t.subjectName] = { teacher: t.teacherName, room: "Classroom" };
  }
  const subjectNames = new Set([
    ...Object.keys(subjects),
    ...o.assignments.map((a) => a.subject),
    ...o.results.map((r) => r.subject),
    ...o.examSchedules.map((e) => e.subject),
  ]);
  SUBJECTS = {};
  [...subjectNames].forEach((name, i) => {
    SUBJECTS[name] = { teacher: subjects[name]?.teacher || "Faculty", room: subjects[name]?.room || "Classroom", ...PALETTE[i % PALETTE.length] };
  });

  // ── attendance ──
  HOLIDAYS = {};
  ABSENT = {};
  LATE = {};
  LIVE_ATTENDANCE = {};
  for (const a of o.attendance) {
    const iso = isoFrom(a.date);
    const status = a.status === "Present" ? "present" : a.status === "Late" ? "late" : "absent";
    LIVE_ATTENDANCE[iso] = { status, note: a.status === "Leave" ? a.remarks || "On leave" : a.remarks || "" };
  }
  const firstMarked = o.attendance.length ? isoFrom(o.attendance[0].date) : null;
  SESSION_START_ISO = firstMarked || isoFrom(o.allocationDate) || TODAY_ISO;
  SUBJECT_ATTENDANCE = []; // attendance is marked per day, not per subject
  INITIAL_LEAVES = [];

  // ── assignments ──
  INITIAL_ASSIGNMENTS = o.assignments.map((a) => {
    const due = isoFrom(a.dueDate);
    return {
      id: a.id,
      title: a.title,
      subject: a.subject,
      description: a.description || "",
      assignedOn: isoFrom(a.createdAt),
      dueDate: due,
      maxMarks: a.total || 0,
      status: due < TODAY_ISO ? "overdue" : "pending",
      attachment: null,
    };
  });

  // ── exams ──
  UPCOMING_EXAMS = o.examSchedules
    .filter((e) => e.date >= TODAY_ISO)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({
      id: e.id,
      name: e.name,
      subject: e.subject,
      date: e.date,
      time: `${to12h(e.startTime)} – ${to12h(e.endTime)}`,
      room: e.invigilator && e.invigilator !== "N/A" ? `Invigilator: ${e.invigilator}` : "—",
      maxMarks: e.maxMarks,
      syllabus: "",
    }));
  RESULTS = o.results.map((r) => ({
    id: r.id,
    exam: r.exam,
    subject: r.subject,
    date: r.date,
    max: r.max,
    obtained: r.obtained,
    avg: r.avg,
    highest: r.highest,
  }));
  EXAM_SUMMARY = o.examSummary.map((e) => ({ exam: e.exam, rank: e.rank }));
  PERFORMANCE_TREND = o.examSummary.map((e) => ({ name: e.exam, percent: e.percent, avg: e.avg }));

  // ── fees: structure items + extra charges, covered by payments in order ──
  const fees = o.fees || {};
  const startYear = Number(String(fees.structure?.academicYear || "").slice(0, 4)) || now.getFullYear();
  const items = [
    ...(fees.structure?.feeTypes || []).map((ft, i) => ({
      id: ft._id || `fee-${i}`,
      title: ft.name,
      category: ft.isOptional ? "Optional" : "Fee",
      due: isoOf(startYear, 3, 10),
      amount: Number(ft.amount) || 0,
    })),
    ...(fees.extraCharges || []).map((c) => ({
      id: c.id,
      title: c.description,
      category: "Extra",
      due: isoFrom(c.date),
      amount: Number(c.amount) || 0,
    })),
  ];
  const payments = [...(fees.payments || [])].filter((p) => p.status !== "failed");
  let credit = payments.reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const lastPayment = payments[payments.length - 1];
  const MODE = { online: "Online", cheque: "Cheque", cash: "Cash", "bank-transfer": "Bank Transfer" };
  INITIAL_FEES = items.map((item) => {
    if (credit >= item.amount && item.amount > 0) {
      credit -= item.amount;
      return {
        ...item,
        status: "Paid",
        paidOn: isoFrom(lastPayment?.date) || TODAY_ISO,
        receipt: lastPayment ? `RCP-${lastPayment.id.slice(-6).toUpperCase()}` : "—",
        mode: MODE[lastPayment?.method] || "—",
      };
    }
    return { ...item, status: item.due < TODAY_ISO ? "Overdue" : "Pending" };
  });

  // ── library ──
  const lib = o.library || {};
  ISSUED_BOOKS = (lib.issues || [])
    .filter((i) => i.status !== "Returned")
    .map((i) => ({ id: i.id, title: i.title, author: i.author, issued: isoFrom(i.issueDate), due: isoFrom(i.dueDate) }));
  BOOK_HISTORY = (lib.issues || [])
    .filter((i) => i.status === "Returned")
    .map((i) => ({ id: i.id, title: i.title, author: i.author, issued: isoFrom(i.issueDate), returned: isoFrom(i.returnDate), fine: i.fineAmount || 0 }));
  INITIAL_CATALOG = (lib.catalog || []).map((b) => ({ id: b.id, title: b.title, author: b.author, category: b.category, available: b.available }));

  // ── notices & events ──
  NOTICES = (o.notices || []).map((n) => ({
    id: n.id,
    title: n.title,
    category: n.category,
    priority: ["Fee", "PTM"].includes(n.category) ? "high" : "normal",
    date: isoFrom(n.date),
    from: o.institution?.name || "School Office",
    body: n.message,
  }));
  INITIAL_MESSAGES = [];
  const TONES = { Event: "amber", PTM: "green", Academic: "sand", Fee: "dark", General: "sand" };
  EVENTS = (o.notices || [])
    .filter((n) => n.eventAt)
    .map((n) => {
      const d = new Date(n.eventAt);
      return { date: localIso(d), title: n.title, time: to12h(`${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`), tone: TONES[n.category] || "sand" };
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}
