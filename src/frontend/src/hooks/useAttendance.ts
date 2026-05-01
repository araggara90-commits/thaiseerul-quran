import type { AttendanceRecord } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const STORAGE_KEY = "thaiseerul_attendance";

function loadRecords(): AttendanceRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AttendanceRecord[];
  } catch {
    // ignore
  }
  return [];
}

function saveRecords(records: AttendanceRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function generateId(): string {
  return `a${Date.now()}`;
}

export function useAttendance(month?: string) {
  const qc = useQueryClient();

  const query = useQuery<AttendanceRecord[]>({
    queryKey: ["attendance", month],
    queryFn: () => {
      const all = loadRecords();
      return month ? all.filter((r) => r.month === month) : all;
    },
    staleTime: 0,
  });

  const addRecord = useMutation({
    mutationFn: async (data: Omit<AttendanceRecord, "id">) => {
      const records = loadRecords();
      const newRecord: AttendanceRecord = { ...data, id: generateId() };
      // Avoid duplicate per student+date
      const exists = records.findIndex(
        (r) => r.studentId === data.studentId && r.date === data.date,
      );
      if (exists !== -1) {
        records[exists] = { ...records[exists], ...data };
      } else {
        records.push(newRecord);
      }
      saveRecords(records);
      return newRecord;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] }),
  });

  const updateRecord = useMutation({
    mutationFn: async (data: AttendanceRecord) => {
      const records = loadRecords();
      const idx = records.findIndex((r) => r.id === data.id);
      if (idx !== -1) records[idx] = data;
      saveRecords(records);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] }),
  });

  const deleteRecord = useMutation({
    mutationFn: async (id: string) => {
      const records = loadRecords().filter((r) => r.id !== id);
      saveRecords(records);
      return id;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] }),
  });

  return {
    records: query.data ?? [],
    isLoading: query.isLoading,
    addRecord,
    updateRecord,
    deleteRecord,
  };
}
