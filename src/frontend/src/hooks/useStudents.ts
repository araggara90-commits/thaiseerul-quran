import type { Student } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const STORAGE_KEY = "thaiseerul_students";

function loadStudents(): Student[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Student[];
  } catch {
    // ignore
  }
  // Default sample students
  return [
    {
      id: "s1",
      name: "Fathimath Sana",
      contact: "+960 7712345",
      parentName: "Ahmed Ali",
      houseName: "Vilufushi",
      monthlyFee: 250,
      paymentStatus: "Paid",
      enrolledDate: "2024-01-15",
      notes: "",
    },
    {
      id: "s2",
      name: "Ibrahim Rauf",
      contact: "+960 7823456",
      parentName: "Mohamed Rauf",
      houseName: "Hiyaa Flat B4",
      monthlyFee: 250,
      paymentStatus: "Pending",
      enrolledDate: "2024-02-10",
      notes: "",
    },
    {
      id: "s3",
      name: "Aminath Zahra",
      contact: "+960 7934567",
      parentName: "Hassan Saeed",
      houseName: "Maafannu",
      monthlyFee: 250,
      paymentStatus: "Paid",
      enrolledDate: "2024-03-01",
      notes: "",
    },
    {
      id: "s4",
      name: "Ali Shafeeu",
      contact: "+960 7645678",
      parentName: "Shafeeu Ibrahim",
      houseName: "Galolhu",
      monthlyFee: 250,
      paymentStatus: "Pending",
      enrolledDate: "2024-03-20",
      notes: "",
    },
  ];
}

function saveStudents(students: Student[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function generateId(): string {
  return `s${Date.now()}`;
}

export function useStudents() {
  const qc = useQueryClient();

  const query = useQuery<Student[]>({
    queryKey: ["students"],
    queryFn: () => loadStudents(),
    staleTime: 0,
  });

  const invalidateAll = () => {
    qc.invalidateQueries({ queryKey: ["students"] });
    qc.invalidateQueries({ queryKey: ["finance"] });
  };

  const addStudent = useMutation({
    mutationFn: async (data: Omit<Student, "id">) => {
      const students = loadStudents();
      const newStudent: Student = { ...data, id: generateId() };
      students.push(newStudent);
      saveStudents(students);
      return newStudent;
    },
    onSuccess: invalidateAll,
  });

  const updateStudent = useMutation({
    mutationFn: async (data: Student) => {
      const students = loadStudents();
      const idx = students.findIndex((s) => s.id === data.id);
      if (idx !== -1) students[idx] = data;
      saveStudents(students);
      return data;
    },
    onSuccess: invalidateAll,
  });

  const deleteStudent = useMutation({
    mutationFn: async (id: string) => {
      const students = loadStudents().filter((s) => s.id !== id);
      saveStudents(students);
      return id;
    },
    onSuccess: invalidateAll,
  });

  const updatePaymentStatus = useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: string; status: "Paid" | "Pending" }) => {
      const students = loadStudents();
      const idx = students.findIndex((s) => s.id === id);
      if (idx !== -1) students[idx].paymentStatus = status;
      saveStudents(students);
      return { id, status };
    },
    onSuccess: invalidateAll,
  });

  return {
    students: query.data ?? [],
    isLoading: query.isLoading,
    addStudent,
    updateStudent,
    deleteStudent,
    updatePaymentStatus,
  };
}
