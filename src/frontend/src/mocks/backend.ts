import { PaymentStatus } from "../backend";
import type { backendInterface, Student, AttendanceRecord, FinanceSummary } from "../backend";

let students: Student[] = [
  {
    id: BigInt(1),
    name: "Ahmed Mohamed",
    contactNumber: "+960 7912345",
    parentName: "Mohamed Ali",
    houseName: "Green House",
    monthlyFee: BigInt(250),
    paymentStatus: PaymentStatus.Paid,
  },
  {
    id: BigInt(2),
    name: "Fatima Ibrahim",
    contactNumber: "+960 7823456",
    parentName: "Ibrahim Hassan",
    houseName: "Blue Villa",
    monthlyFee: BigInt(250),
    paymentStatus: PaymentStatus.Pending,
  },
  {
    id: BigInt(3),
    name: "Ali Hassan",
    contactNumber: "+960 7734567",
    parentName: "Hassan Ahmed",
    houseName: "Palm House",
    monthlyFee: BigInt(250),
    paymentStatus: PaymentStatus.Paid,
  },
];

let attendance: AttendanceRecord[] = [
  { studentId: BigInt(1), date: "2026-04-29", present: true },
  { studentId: BigInt(2), date: "2026-04-29", present: false },
  { studentId: BigInt(3), date: "2026-04-29", present: true },
];

let storedPin = "4411";
let nextId = BigInt(4);

function computeFinance(): FinanceSummary {
  const totalExpected = BigInt(students.length) * BigInt(250);
  const paidStudents = students.filter((s) => s.paymentStatus === PaymentStatus.Paid);
  const totalPaid = BigInt(paidStudents.length) * BigInt(250);
  const totalPending = totalExpected - totalPaid;
  return {
    totalExpected,
    totalPaid,
    totalPending,
    studentCount: BigInt(students.length),
  };
}

export const mockBackend: backendInterface = {
  verifyPin: async (inputPin: string) => inputPin === storedPin,

  updatePin: async (currentPin: string, newPin: string) => {
    if (currentPin !== storedPin) return false;
    storedPin = newPin;
    return true;
  },

  addStudent: async (name, contactNumber, parentName, houseName) => {
    const student: Student = {
      id: nextId,
      name,
      contactNumber,
      parentName,
      houseName,
      monthlyFee: BigInt(250),
      paymentStatus: PaymentStatus.Pending,
    };
    nextId = nextId + BigInt(1);
    students = [...students, student];
    return student;
  },

  deleteStudent: async (id) => {
    const before = students.length;
    students = students.filter((s) => s.id !== id);
    return students.length < before;
  },

  updateStudent: async (id, name, contactNumber, parentName, houseName) => {
    const idx = students.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    students = students.map((s) =>
      s.id === id ? { ...s, name, contactNumber, parentName, houseName } : s,
    );
    return true;
  },

  updatePaymentStatus: async (id, status) => {
    const idx = students.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    students = students.map((s) => (s.id === id ? { ...s, paymentStatus: status } : s));
    return true;
  },

  getStudents: async () => [...students],

  getStudent: async (id) => students.find((s) => s.id === id) ?? null,

  markAttendance: async (studentId, date, present) => {
    const idx = attendance.findIndex((a) => a.studentId === studentId && a.date === date);
    if (idx === -1) {
      attendance = [...attendance, { studentId, date, present }];
    } else {
      attendance = attendance.map((a) =>
        a.studentId === studentId && a.date === date ? { ...a, present } : a,
      );
    }
  },

  getAttendanceByDate: async (date) => attendance.filter((a) => a.date === date),

  getAttendanceByMonth: async (yearMonth) =>
    attendance.filter((a) => a.date.startsWith(yearMonth)),

  getFinanceSummary: async () => computeFinance(),

  exportData: async () =>
    JSON.stringify({
      students: students.map((s) => ({ ...s, id: s.id.toString(), monthlyFee: s.monthlyFee.toString() })),
      attendance: attendance.map((a) => ({ ...a, studentId: a.studentId.toString() })),
    }),

  importData: async (_json) => true,

  resetAllData: async () => {
    students = [];
    attendance = [];
    storedPin = "4411";
    nextId = BigInt(1);
  },
};
