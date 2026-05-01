import type { FinanceSummary } from "@/types";
import { useQuery } from "@tanstack/react-query";

const STUDENTS_KEY = "thaiseerul_students";

interface RawStudent {
  id: string;
  monthlyFee: number;
  paymentStatus: "Paid" | "Pending";
}

function loadStudentsRaw(): RawStudent[] {
  try {
    const raw = localStorage.getItem(STUDENTS_KEY);
    if (raw) return JSON.parse(raw) as RawStudent[];
  } catch {
    // ignore
  }
  // Return defaults matching useStudents defaults
  return [
    { id: "s1", monthlyFee: 250, paymentStatus: "Paid" },
    { id: "s2", monthlyFee: 250, paymentStatus: "Pending" },
    { id: "s3", monthlyFee: 250, paymentStatus: "Paid" },
    { id: "s4", monthlyFee: 250, paymentStatus: "Pending" },
  ];
}

export function useFinance(month?: string) {
  const targetMonth = month ?? new Date().toISOString().slice(0, 7);

  const query = useQuery<FinanceSummary>({
    queryKey: ["finance", targetMonth],
    queryFn: () => {
      const students = loadStudentsRaw();
      const totalStudents = students.length;
      const totalExpected = students.reduce((sum, s) => sum + s.monthlyFee, 0);
      const paidStudents = students.filter((s) => s.paymentStatus === "Paid");
      const pendingStudents = students.filter(
        (s) => s.paymentStatus === "Pending",
      );
      const totalPaid = paidStudents.reduce((sum, s) => sum + s.monthlyFee, 0);
      const totalPending = pendingStudents.reduce(
        (sum, s) => sum + s.monthlyFee,
        0,
      );

      return {
        month: targetMonth,
        totalStudents,
        totalExpected,
        totalPaid,
        totalPending,
        paidStudents: paidStudents.length,
        pendingStudents: pendingStudents.length,
      };
    },
    staleTime: 0,
  });

  return {
    summary: query.data,
    isLoading: query.isLoading,
  };
}
