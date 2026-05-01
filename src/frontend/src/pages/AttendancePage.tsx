import { IslamicBorder } from "@/components/IslamicBorder";
import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAttendance } from "@/hooks/useAttendance";
import { useStudents } from "@/hooks/useStudents";
import type { AttendanceRecord, Student } from "@/types";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const MONTH_LABELS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const SKELETON_KEYS = Array.from({ length: 35 }, (_, i) => `skel-${i}`);
const EMPTY_CELL_KEYS = ["e0", "e1", "e2", "e3", "e4", "e5", "e6"];

// ─── Day Detail Panel ────────────────────────────────────────────────────────

interface DayPanelProps {
  date: string; // YYYY-MM-DD
  day: number;
  month: string; // YYYY-MM
  monthLabel: string;
  students: Student[];
  records: AttendanceRecord[];
  onClose: () => void;
  onToggle: (
    student: Student,
    date: string,
    currentStatus?: AttendanceRecord["status"],
  ) => Promise<void>;
}

function DayDetailPanel({
  date,
  day,
  monthLabel,
  students,
  records,
  onClose,
  onToggle,
}: DayPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Trap focus + close on Escape
  useEffect(() => {
    const prev = document.activeElement as HTMLElement;
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus();
    };
  }, [onClose]);

  const getRecord = (sid: string) =>
    records.find((r) => r.studentId === sid && r.date === date);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      data-ocid="attendance.dialog"
      aria-modal="true"
      aria-label={`Attendance for day ${day}`}
    >
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
        tabIndex={-1}
      />

      {/* Sheet */}
      <div
        ref={panelRef}
        tabIndex={-1}
        className="relative w-full max-w-lg bg-card rounded-t-2xl shadow-2xl slide-up outline-none max-h-[85dvh] flex flex-col"
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="islamic-header-gradient px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div>
            <p className="font-display font-bold text-primary-foreground text-base">
              {monthLabel} {day}
            </p>
            <p className="text-xs text-primary-foreground/70 font-body">
              {date}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/20 text-white hover:bg-white/30 transition-smooth"
            aria-label="Close panel"
            data-ocid="attendance.close_button"
          >
            <X size={16} />
          </button>
        </div>

        {/* Student list */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {students.length === 0 ? (
            <div
              className="text-center py-8"
              data-ocid="attendance.empty_state"
            >
              <p className="text-3xl mb-2">📚</p>
              <p className="font-display font-semibold text-foreground text-sm">
                No students enrolled
              </p>
              <p className="text-xs text-muted-foreground font-body mt-1">
                Add students first
              </p>
            </div>
          ) : (
            students.map((student, si) => {
              const record = getRecord(student.id);
              const isPresent = record?.status === "Present";
              return (
                <div
                  key={student.id}
                  className="flex items-center gap-3 bg-background rounded-xl px-3 py-2.5 card-elevated"
                  data-ocid={`attendance.day_item.${si + 1}`}
                >
                  {/* Attendance toggle */}
                  <button
                    type="button"
                    onClick={() => onToggle(student, date, record?.status)}
                    className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-smooth ${
                      isPresent
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                    }`}
                    aria-label={`Toggle attendance for ${student.name}`}
                    aria-pressed={isPresent}
                    data-ocid={`attendance.checkbox.${si + 1}`}
                  >
                    {isPresent ? (
                      <CheckCircle2 size={20} />
                    ) : (
                      <Circle size={20} />
                    )}
                  </button>

                  {/* Student info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-sm text-foreground truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-body truncate">
                      {student.houseName}
                    </p>
                  </div>

                  {/* Payment badge */}
                  <Badge
                    variant="outline"
                    className={`text-[10px] flex-shrink-0 px-2 py-0 h-5 font-body ${
                      student.paymentStatus === "Paid"
                        ? "border-primary/40 text-primary"
                        : "border-destructive/40 text-destructive"
                    }`}
                    data-ocid={`attendance.payment_badge.${si + 1}`}
                  >
                    {student.paymentStatus === "Paid" ? "✓ Paid" : "⏳ Pending"}
                  </Badge>

                  {/* Attendance label */}
                  <span
                    className={`text-xs font-body font-bold flex-shrink-0 w-14 text-right ${
                      isPresent
                        ? "text-primary"
                        : record?.status === "Absent"
                          ? "text-destructive"
                          : "text-muted-foreground"
                    }`}
                  >
                    {record?.status ?? "—"}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer summary */}
        <div className="flex-shrink-0 border-t border-border px-4 py-3 flex gap-4 bg-muted/40">
          <div className="text-center flex-1">
            <p className="font-display font-bold text-primary text-base">
              {
                records.filter((r) => r.date === date && r.status === "Present")
                  .length
              }
            </p>
            <p className="text-[10px] text-muted-foreground font-body">
              Present
            </p>
          </div>
          <div className="w-px bg-border" />
          <div className="text-center flex-1">
            <p className="font-display font-bold text-destructive text-base">
              {
                records.filter((r) => r.date === date && r.status === "Absent")
                  .length
              }
            </p>
            <p className="text-[10px] text-muted-foreground font-body">
              Absent
            </p>
          </div>
          <div className="w-px bg-border" />
          <div className="text-center flex-1">
            <p className="font-display font-bold text-foreground text-base">
              {students.length}
            </p>
            <p className="text-[10px] text-muted-foreground font-body">Total</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export function AttendancePage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [monthIdx, setMonthIdx] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const month = `${year}-${String(monthIdx + 1).padStart(2, "0")}`;
  const { students, isLoading: studentsLoading } = useStudents();
  const { records, isLoading: attLoading, addRecord } = useAttendance(month);

  // (records already filtered by month — daysWithData derived below)

  const isLoading = studentsLoading || attLoading;

  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, monthIdx, 1).getDay(); // 0=Sun
  const today = now.toISOString().slice(0, 10);

  const prevMonth = () => {
    if (monthIdx === 0) {
      setMonthIdx(11);
      setYear((y) => y - 1);
    } else setMonthIdx((m) => m - 1);
  };
  const nextMonth = () => {
    if (monthIdx === 11) {
      setMonthIdx(0);
      setYear((y) => y + 1);
    } else setMonthIdx((m) => m + 1);
  };

  // Days that have any attendance data this month
  const daysWithData = new Set(records.map((r) => Number(r.date.slice(8, 10))));

  // Handle toggle: Present ↔ Absent (simple binary toggle for clarity)
  const handleToggle = async (
    student: Student,
    date: string,
    currentStatus?: AttendanceRecord["status"],
  ) => {
    const nextStatus: AttendanceRecord["status"] =
      currentStatus === "Present" ? "Absent" : "Present";
    await addRecord.mutateAsync({
      studentId: student.id,
      studentName: student.name,
      date,
      month,
      status: nextStatus,
      paymentStatus: student.paymentStatus,
    });
    toast.success(`${student.name.split(" ")[0]}: ${nextStatus}`, {
      duration: 1500,
    });
  };

  // Monthly summary per student
  const studentSummary = students.map((s) => ({
    student: s,
    presentDays: records.filter(
      (r) => r.studentId === s.id && r.status === "Present",
    ).length,
    absentDays: records.filter(
      (r) => r.studentId === s.id && r.status === "Absent",
    ).length,
  }));

  const selectedDate = selectedDay
    ? `${month}-${String(selectedDay).padStart(2, "0")}`
    : null;

  return (
    <Layout title="Attendance">
      <div className="px-4 pt-4 pb-8 space-y-4 max-w-lg mx-auto w-full fade-in">
        {/* Month selector */}
        <IslamicBorder>
          <div
            className="flex items-center justify-between px-2 py-1"
            data-ocid="attendance.month_selector"
          >
            <button
              type="button"
              onClick={prevMonth}
              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary"
              aria-label="Previous month"
              data-ocid="attendance.prev_month_button"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="text-center">
              <p className="font-display font-bold text-foreground text-lg leading-tight">
                {MONTH_LABELS[monthIdx]}
              </p>
              <p className="text-xs text-muted-foreground font-body">{year}</p>
            </div>
            <button
              type="button"
              onClick={nextMonth}
              className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary"
              aria-label="Next month"
              data-ocid="attendance.next_month_button"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </IslamicBorder>

        {/* Calendar Grid */}
        <div
          className="bg-card rounded-2xl card-elevated overflow-hidden"
          data-ocid="attendance.calendar"
        >
          {/* Day-of-week headers */}
          <div className="grid grid-cols-7 border-b border-border">
            {DAY_LABELS.map((d) => (
              <div
                key={d}
                className="text-center py-2 text-[11px] font-body font-semibold text-muted-foreground"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Loading skeleton */}
          {isLoading ? (
            <div
              className="p-3 grid grid-cols-7 gap-1"
              data-ocid="attendance.loading_state"
            >
              {SKELETON_KEYS.map((k) => (
                <Skeleton key={k} className="h-10 w-full rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-7 gap-px p-2">
              {/* Empty cells before first day */}
              {EMPTY_CELL_KEYS.slice(0, firstDayOfWeek).map((k) => (
                <div key={k} className="h-10" />
              ))}

              {/* Day cells */}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                (day) => {
                  const dateStr = `${month}-${String(day).padStart(2, "0")}`;
                  const isToday = dateStr === today;
                  const hasData = daysWithData.has(day);
                  const presentCount = records.filter(
                    (r) => r.date === dateStr && r.status === "Present",
                  ).length;

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`relative h-10 w-full rounded-lg flex flex-col items-center justify-center transition-smooth hover:bg-primary/10 active:scale-95 ${
                        isToday
                          ? "bg-primary text-primary-foreground font-bold"
                          : "hover:bg-secondary text-foreground"
                      }`}
                      aria-label={`Day ${day}${hasData ? ", has attendance data" : ""}`}
                      data-ocid={`attendance.day.${day}`}
                    >
                      <span
                        className={`text-xs font-body font-semibold leading-none ${isToday ? "text-primary-foreground" : ""}`}
                      >
                        {day}
                      </span>
                      {/* Green dot indicator */}
                      {hasData && (
                        <span className="mt-0.5 flex items-center gap-0.5">
                          {presentCount > 0 && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary block" />
                          )}
                        </span>
                      )}
                    </button>
                  );
                },
              )}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-xs font-body text-muted-foreground px-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary block" />
            Has attendance
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded bg-primary flex items-center justify-center text-[8px] text-white font-bold">
              {now.getDate()}
            </span>
            Today
          </span>
          <span className="ml-auto text-[11px]">Tap a day to mark</span>
        </div>

        {/* Monthly Summary */}
        {!isLoading && students.length > 0 && (
          <div className="space-y-2" data-ocid="attendance.summary_section">
            <h3 className="font-display font-bold text-foreground text-sm px-1">
              Monthly Summary — {MONTH_LABELS[monthIdx]}
            </h3>
            <div className="bg-card rounded-2xl card-elevated overflow-hidden">
              {/* Header row */}
              <div className="grid grid-cols-[1fr_auto_auto] gap-2 px-3 py-2 border-b border-border bg-muted/30">
                <span className="text-[11px] font-body font-semibold text-muted-foreground">
                  Student
                </span>
                <span className="text-[11px] font-body font-semibold text-primary w-14 text-center">
                  Present
                </span>
                <span className="text-[11px] font-body font-semibold text-destructive w-14 text-center">
                  Absent
                </span>
              </div>

              {studentSummary.map(
                ({ student, presentDays, absentDays }, si) => (
                  <div
                    key={student.id}
                    className="grid grid-cols-[1fr_auto_auto] gap-2 items-center px-3 py-2.5 border-b border-border last:border-0"
                    data-ocid={`attendance.summary_item.${si + 1}`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-body font-semibold text-foreground truncate">
                        {student.name}
                      </p>
                      <Badge
                        variant="outline"
                        className={`text-[9px] px-1.5 py-0 h-4 mt-0.5 font-body ${
                          student.paymentStatus === "Paid"
                            ? "border-primary/40 text-primary"
                            : "border-destructive/40 text-destructive"
                        }`}
                      >
                        {student.paymentStatus}
                      </Badge>
                    </div>
                    <div className="w-14 text-center">
                      <span className="font-display font-bold text-sm text-primary">
                        {presentDays}
                      </span>
                      <p className="text-[10px] text-muted-foreground font-body">
                        days
                      </p>
                    </div>
                    <div className="w-14 text-center">
                      <span className="font-display font-bold text-sm text-destructive">
                        {absentDays}
                      </span>
                      <p className="text-[10px] text-muted-foreground font-body">
                        days
                      </p>
                    </div>
                  </div>
                ),
              )}

              {/* Totals row */}
              <div className="grid grid-cols-[1fr_auto_auto] gap-2 items-center px-3 py-2.5 bg-muted/40 border-t-2 border-primary/20">
                <span className="text-xs font-body font-semibold text-muted-foreground">
                  Total ({students.length} students)
                </span>
                <div className="w-14 text-center">
                  <span className="font-display font-bold text-sm text-primary">
                    {records.filter((r) => r.status === "Present").length}
                  </span>
                </div>
                <div className="w-14 text-center">
                  <span className="font-display font-bold text-sm text-destructive">
                    {records.filter((r) => r.status === "Absent").length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && students.length === 0 && (
          <div className="text-center py-12" data-ocid="attendance.empty_state">
            <p className="text-5xl mb-3">📅</p>
            <p className="font-display font-semibold text-foreground">
              No students enrolled
            </p>
            <p className="text-sm text-muted-foreground font-body mt-1">
              Add students to start tracking attendance
            </p>
          </div>
        )}
      </div>

      {/* Day Detail Panel */}
      {selectedDay !== null && selectedDate !== null && (
        <DayDetailPanel
          date={selectedDate}
          day={selectedDay}
          month={month}
          monthLabel={MONTH_LABELS[monthIdx]}
          students={students}
          records={records}
          onClose={() => setSelectedDay(null)}
          onToggle={handleToggle}
        />
      )}
    </Layout>
  );
}
