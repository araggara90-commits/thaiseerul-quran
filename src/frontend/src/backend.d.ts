import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FinanceSummary {
    totalPaid: bigint;
    totalExpected: bigint;
    totalPending: bigint;
    studentCount: bigint;
}
export interface AttendanceRecord {
    studentId: StudentId;
    present: boolean;
    date: string;
}
export type StudentId = bigint;
export interface Student {
    id: StudentId;
    paymentStatus: PaymentStatus;
    name: string;
    contactNumber: string;
    monthlyFee: bigint;
    houseName: string;
    parentName: string;
}
export enum PaymentStatus {
    Paid = "Paid",
    Pending = "Pending"
}
export interface backendInterface {
    addStudent(name: string, contactNumber: string, parentName: string, houseName: string): Promise<Student>;
    deleteStudent(id: StudentId): Promise<boolean>;
    exportData(): Promise<string>;
    getAttendanceByDate(date: string): Promise<Array<AttendanceRecord>>;
    getAttendanceByMonth(yearMonth: string): Promise<Array<AttendanceRecord>>;
    getFinanceSummary(): Promise<FinanceSummary>;
    getStudent(id: StudentId): Promise<Student | null>;
    getStudents(): Promise<Array<Student>>;
    importData(json: string): Promise<boolean>;
    markAttendance(studentId: bigint, date: string, present: boolean): Promise<void>;
    resetAllData(): Promise<void>;
    updatePaymentStatus(id: StudentId, status: PaymentStatus): Promise<boolean>;
    updatePin(currentPin: string, newPin: string): Promise<boolean>;
    updateStudent(id: StudentId, name: string, contactNumber: string, parentName: string, houseName: string): Promise<boolean>;
    verifyPin(inputPin: string): Promise<boolean>;
}
