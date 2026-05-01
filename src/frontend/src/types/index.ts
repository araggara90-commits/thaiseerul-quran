// Core student type matching backend schema
export interface Student {
  id: string;
  name: string;
  contact: string;
  parentName: string;
  houseName: string;
  monthlyFee: number;
  paymentStatus: "Paid" | "Pending";
  enrolledDate: string;
  notes: string;
}

// Attendance record type
export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  date: string; // ISO date string YYYY-MM-DD
  month: string; // YYYY-MM
  status: "Present" | "Absent" | "Late";
  paymentStatus: "Paid" | "Pending";
}

// Monthly attendance summary for a student
export interface MonthlyAttendance {
  studentId: string;
  studentName: string;
  month: string;
  daysPresent: number;
  daysAbsent: number;
  daysLate: number;
  paymentStatus: "Paid" | "Pending";
}

// Finance summary
export interface FinanceSummary {
  month: string;
  totalStudents: number;
  totalExpected: number;
  totalPaid: number;
  totalPending: number;
  paidStudents: number;
  pendingStudents: number;
}

// PIN verification result
export interface PinVerifyResult {
  success: boolean;
  message?: string;
}

// App settings
export interface AppSettings {
  currentPin: string;
  appName: string;
  teacherName: string;
  contact: string;
  accountName: string;
  accountNumber: string;
}

// Navigation item
export interface NavItem {
  path: string;
  label: string;
  icon: string;
}
