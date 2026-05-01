import { IslamicBorder } from "@/components/IslamicBorder";
import { GeometricStar } from "@/components/IslamicIcons";
import { Layout } from "@/components/Layout";
import { PaymentReminderCard } from "@/components/PaymentReminderCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useFinance } from "@/hooks/useFinance";
import { useStudents } from "@/hooks/useStudents";
import type { Student } from "@/types";
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  DollarSign,
  ImageIcon,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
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

const REMINDER_TEXT = `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh,

This is a kind reminder that the Quran class fee of 250 MVR is pending. We kindly request you to make the payment at your earliest convenience to continue supporting the classes.

Account Name: Saudhulla khatim
Account Number: 7703244990001

If you have already made the payment, please disregard this message.

جَزَاكُمُ اللَّهُ خَيْرًا`;

interface SummaryCardProps {
  label: string;
  amount: number;
  icon: React.ReactNode;
  accentColor: string;
  bgTint?: string;
  delay: string;
  ocid: string;
}

function SummaryCard({
  label,
  amount,
  icon,
  accentColor,
  bgTint,
  delay,
  ocid,
}: SummaryCardProps) {
  return (
    <div
      className="rounded-2xl p-5 card-elevated fade-in border-l-4"
      style={{
        animationDelay: delay,
        borderLeftColor: accentColor,
        background: bgTint ?? "oklch(var(--card))",
      }}
      data-ocid={ocid}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-body uppercase tracking-widest text-muted-foreground font-semibold mb-2">
            {label}
          </p>
          <p
            className="font-display font-bold text-3xl leading-none"
            style={{ color: accentColor }}
          >
            {amount.toLocaleString()}
          </p>
          <p className="text-xs text-muted-foreground font-body mt-1">MVR</p>
        </div>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accentColor}18` }}
        >
          <span style={{ color: accentColor }}>{icon}</span>
        </div>
      </div>
    </div>
  );
}

function StudentRow({ student, index }: { student: Student; index: number }) {
  const isPaid = student.paymentStatus === "Paid";
  return (
    <div
      className="flex items-center justify-between bg-card rounded-xl px-4 py-3 border card-elevated"
      style={{
        borderColor: isPaid
          ? "oklch(0.45 0.15 152.5 / 0.25)"
          : "oklch(0.65 0.18 55 / 0.3)",
      }}
      data-ocid={`finance.student_row.${index}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-display font-bold"
          style={
            isPaid
              ? {
                  background: "oklch(0.45 0.15 152.5 / 0.12)",
                  color: "oklch(0.45 0.15 152.5)",
                }
              : {
                  background: "oklch(0.65 0.18 55 / 0.12)",
                  color: "oklch(0.55 0.18 55)",
                }
          }
        >
          {student.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-body font-semibold text-foreground truncate">
            {student.name}
          </p>
          {student.houseName && (
            <p className="text-xs text-muted-foreground font-body truncate">
              {student.houseName}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <p
          className="text-sm font-display font-bold"
          style={{
            color: isPaid ? "oklch(0.45 0.15 152.5)" : "oklch(0.55 0.18 55)",
          }}
        >
          MVR {student.monthlyFee}
        </p>
        <span
          className="text-xs font-body font-semibold px-2 py-0.5 rounded-full border"
          style={
            isPaid
              ? {
                  color: "oklch(0.45 0.15 152.5)",
                  borderColor: "oklch(0.45 0.15 152.5 / 0.35)",
                  background: "oklch(0.45 0.15 152.5 / 0.08)",
                }
              : {
                  color: "oklch(0.55 0.18 55)",
                  borderColor: "oklch(0.65 0.18 55 / 0.4)",
                  background: "oklch(0.65 0.18 55 / 0.1)",
                }
          }
        >
          {isPaid ? "Paid" : "Pending"}
        </span>
      </div>
    </div>
  );
}

export function FinancePage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [monthIdx, setMonthIdx] = useState(now.getMonth());
  const [reminderOpen, setReminderOpen] = useState(false);
  const [reminderCardStudent, setReminderCardStudent] =
    useState<Student | null>(null);

  const month = `${year}-${String(monthIdx + 1).padStart(2, "0")}`;
  const { summary, isLoading } = useFinance(month);
  const { students } = useStudents();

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

  const paidStudents = students.filter((s) => s.paymentStatus === "Paid");
  const pendingStudents = students.filter((s) => s.paymentStatus === "Pending");

  const totalExpected = summary?.totalExpected ?? 0;
  const totalPaid = summary?.totalPaid ?? 0;
  const totalPending = summary?.totalPending ?? 0;
  const collectionRate =
    totalExpected > 0 ? Math.round((totalPaid / totalExpected) * 100) : 0;

  const handleCopyReminder = () => {
    navigator.clipboard.writeText(REMINDER_TEXT).then(() => {
      toast.success("Reminder message copied!");
    });
  };

  return (
    <Layout title="Finance">
      <div className="px-4 pt-4 pb-8 space-y-5 max-w-lg mx-auto w-full">
        {/* Month selector */}
        <div
          className="flex items-center justify-between bg-card rounded-xl px-4 py-3 card-elevated"
          data-ocid="finance.month_selector"
        >
          <button
            type="button"
            onClick={prevMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary"
            aria-label="Previous month"
            data-ocid="finance.prev_month_button"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="text-center">
            <p className="font-display font-bold text-foreground">
              {MONTH_LABELS[monthIdx]} {year}
            </p>
            <p className="text-xs text-muted-foreground font-body">
              Finance Report
            </p>
          </div>
          <button
            type="button"
            onClick={nextMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary"
            aria-label="Next month"
            data-ocid="finance.next_month_button"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Student count & fee pill */}
        <IslamicBorder variant="top" className="bg-card fade-in">
          <div className="px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users size={15} style={{ color: "oklch(0.45 0.15 152.5)" }} />
              <p className="text-sm font-body text-foreground">
                <span
                  className="font-bold font-display"
                  style={{ color: "oklch(0.45 0.15 152.5)" }}
                >
                  {students.length}
                </span>{" "}
                students enrolled
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <span style={{ color: "oklch(0.73 0.18 85.5)" }}>
                <GeometricStar className="w-3.5 h-3.5" />
              </span>
              <p className="text-xs font-body text-muted-foreground">
                Fixed fee:{" "}
                <span
                  className="font-semibold"
                  style={{ color: "oklch(0.73 0.18 85.5)" }}
                >
                  250 MVR
                </span>
              </p>
            </div>
          </div>
        </IslamicBorder>

        {isLoading ? (
          <div className="space-y-3" data-ocid="finance.loading_state">
            {(["a", "b", "c"] as const).map((k) => (
              <Skeleton key={k} className="h-28 rounded-2xl w-full" />
            ))}
          </div>
        ) : (
          <>
            {/* 3 Large Summary Cards */}
            <div className="space-y-3" data-ocid="finance.summary_cards">
              <SummaryCard
                label="Total Expected Income"
                amount={totalExpected}
                icon={<DollarSign size={20} />}
                accentColor="oklch(0.73 0.18 85.5)"
                delay="0s"
                ocid="finance.expected_card"
              />
              <SummaryCard
                label="Total Paid"
                amount={totalPaid}
                icon={<CheckCircle2 size={20} />}
                accentColor="oklch(0.45 0.15 152.5)"
                bgTint="oklch(0.45 0.15 152.5 / 0.04)"
                delay="0.08s"
                ocid="finance.paid_card"
              />
              <SummaryCard
                label="Total Pending"
                amount={totalPending}
                icon={<Clock size={20} />}
                accentColor="oklch(0.6 0.18 55)"
                bgTint="oklch(0.65 0.18 55 / 0.05)"
                delay="0.16s"
                ocid="finance.pending_card"
              />
            </div>

            {/* Progress bar */}
            <div
              className="bg-card rounded-xl p-4 card-elevated fade-in"
              style={{ animationDelay: "0.24s" }}
              data-ocid="finance.collection_rate"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <TrendingUp
                    size={15}
                    style={{ color: "oklch(0.45 0.15 152.5)" }}
                  />
                  <p className="font-body font-semibold text-sm text-foreground">
                    Collection Rate
                  </p>
                </div>
                <p
                  className="font-display font-bold text-lg"
                  style={{
                    color:
                      collectionRate >= 80
                        ? "oklch(0.45 0.15 152.5)"
                        : collectionRate >= 50
                          ? "oklch(0.6 0.18 55)"
                          : "oklch(0.55 0.22 25)",
                  }}
                >
                  {collectionRate}%
                </p>
              </div>
              <div className="w-full h-3 rounded-full overflow-hidden bg-secondary">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: `${collectionRate}%`,
                    background:
                      collectionRate >= 80
                        ? "linear-gradient(90deg, oklch(0.4 0.14 158), oklch(0.45 0.15 152.5))"
                        : collectionRate >= 50
                          ? "linear-gradient(90deg, oklch(0.55 0.2 68), oklch(0.65 0.18 55))"
                          : "linear-gradient(90deg, oklch(0.5 0.22 30), oklch(0.55 0.22 25))",
                  }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <p className="text-xs text-muted-foreground font-body">
                  <span
                    className="font-semibold"
                    style={{ color: "oklch(0.45 0.15 152.5)" }}
                  >
                    {paidStudents.length}
                  </span>{" "}
                  paid
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  <span
                    className="font-semibold"
                    style={{ color: "oklch(0.6 0.18 55)" }}
                  >
                    {pendingStudents.length}
                  </span>{" "}
                  pending
                </p>
              </div>
            </div>

            {/* Payment Reminder section */}
            {pendingStudents.length > 0 && (
              <div
                className="rounded-xl card-elevated fade-in overflow-hidden border"
                style={{
                  animationDelay: "0.32s",
                  borderColor: "oklch(0.65 0.18 55 / 0.35)",
                  background: "oklch(0.65 0.18 55 / 0.04)",
                }}
                data-ocid="finance.reminder_section"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between px-4 py-3 transition-smooth hover:opacity-80"
                  onClick={() => setReminderOpen((v) => !v)}
                  data-ocid="finance.reminder_toggle"
                >
                  <div className="flex items-center gap-2">
                    <AlertCircle
                      size={15}
                      style={{ color: "oklch(0.6 0.18 55)" }}
                    />
                    <p
                      className="text-sm font-display font-semibold"
                      style={{ color: "oklch(0.5 0.18 55)" }}
                    >
                      Payment Reminder
                    </p>
                  </div>
                  <span
                    className="text-xs font-body font-bold px-2 py-0.5 rounded-full border"
                    style={{
                      color: "oklch(0.55 0.18 55)",
                      borderColor: "oklch(0.65 0.18 55 / 0.4)",
                      background: "oklch(0.65 0.18 55 / 0.12)",
                    }}
                  >
                    {pendingStudents.length} due
                  </span>
                </button>

                {reminderOpen && (
                  <div className="px-4 pb-4 space-y-3">
                    <div
                      className="rounded-xl border p-4"
                      style={{
                        borderColor: "oklch(0.65 0.18 55 / 0.3)",
                        background: "oklch(var(--card))",
                      }}
                    >
                      <p
                        className="text-sm leading-loose text-foreground whitespace-pre-line"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {REMINDER_TEXT}
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full gap-2"
                      style={{
                        borderColor: "oklch(0.65 0.18 55 / 0.5)",
                        color: "oklch(0.5 0.18 55)",
                      }}
                      onClick={handleCopyReminder}
                      data-ocid="finance.copy_reminder_button"
                    >
                      <Copy size={13} />
                      Copy Reminder Message
                    </Button>

                    <div className="space-y-1.5">
                      <p className="text-xs font-body font-semibold uppercase tracking-wide text-muted-foreground">
                        Save reminder as image:
                      </p>
                      {pendingStudents.map((s, i) => (
                        <div
                          key={s.id}
                          className="flex items-center gap-2 bg-card rounded-lg px-3 py-2 border"
                          style={{ borderColor: "oklch(0.65 0.18 55 / 0.25)" }}
                          data-ocid={`finance.reminder_student.${i + 1}`}
                        >
                          <Clock
                            size={12}
                            style={{ color: "oklch(0.6 0.18 55)" }}
                            className="flex-shrink-0"
                          />
                          <p className="text-sm font-body text-foreground font-medium flex-1">
                            {s.name}
                          </p>
                          {s.contact && (
                            <p className="text-xs text-muted-foreground font-body">
                              {s.contact}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => setReminderCardStudent(s)}
                            className="flex items-center gap-1 text-xs font-body font-semibold px-2.5 py-1 rounded-full border transition-smooth flex-shrink-0"
                            style={{
                              borderColor: "oklch(0.45 0.15 152.5 / 0.4)",
                              color: "oklch(0.45 0.15 152.5)",
                            }}
                            data-ocid={`finance.save_image_button.${i + 1}`}
                          >
                            <ImageIcon size={11} />
                            Image
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Student-by-student breakdown */}
            <div data-ocid="finance.student_breakdown">
              <h3 className="font-display font-bold text-foreground text-sm mb-3 uppercase tracking-widest flex items-center gap-2">
                <span style={{ color: "oklch(0.73 0.18 85.5)" }}>
                  <GeometricStar className="w-3.5 h-3.5" />
                </span>
                Payment Details
              </h3>

              {students.length === 0 ? (
                <div
                  className="text-center py-10 bg-card rounded-xl card-elevated"
                  data-ocid="finance.empty_state"
                >
                  <Users
                    size={36}
                    className="mx-auto mb-3 text-muted-foreground"
                  />
                  <p className="font-body text-muted-foreground text-sm">
                    No students enrolled yet
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {paidStudents.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 px-1 mb-2">
                        <CheckCircle2
                          size={13}
                          style={{ color: "oklch(0.45 0.15 152.5)" }}
                        />
                        <p
                          className="text-xs font-body font-semibold uppercase tracking-wide"
                          style={{ color: "oklch(0.45 0.15 152.5)" }}
                        >
                          Paid — {paidStudents.length}
                        </p>
                      </div>
                      {paidStudents.map((s, i) => (
                        <StudentRow key={s.id} student={s} index={i + 1} />
                      ))}
                    </div>
                  )}

                  {pendingStudents.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 px-1 mb-2">
                        <Clock
                          size={13}
                          style={{ color: "oklch(0.6 0.18 55)" }}
                        />
                        <p
                          className="text-xs font-body font-semibold uppercase tracking-wide"
                          style={{ color: "oklch(0.6 0.18 55)" }}
                        >
                          Pending — {pendingStudents.length}
                        </p>
                      </div>
                      {pendingStudents.map((s, i) => (
                        <StudentRow
                          key={s.id}
                          student={s}
                          index={paidStudents.length + i + 1}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Reminder card modal */}
      <Dialog
        open={!!reminderCardStudent}
        onOpenChange={(o) => !o && setReminderCardStudent(null)}
      >
        <DialogContent
          className="mx-4 rounded-xl max-w-xs"
          data-ocid="finance.reminder_card_modal.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-base flex items-center gap-2">
              <ImageIcon size={16} className="text-primary" /> Reminder Image
            </DialogTitle>
          </DialogHeader>
          {reminderCardStudent && (
            <div className="overflow-auto pb-2">
              <PaymentReminderCard studentName={reminderCardStudent.name} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
