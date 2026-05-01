import { AccountInfoCard } from "@/components/AccountInfoCard";
import { IslamicBorder } from "@/components/IslamicBorder";
import {
  CrescentMoon,
  GeometricStar,
  MosqueSilhouette,
  QuranBook,
} from "@/components/IslamicIcons";
import { Layout } from "@/components/Layout";
import { PaymentReminderCard } from "@/components/PaymentReminderCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useFinance } from "@/hooks/useFinance";
import { useStudents } from "@/hooks/useStudents";
import type { Student } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Bell, Check, Copy, ImageIcon, Share2 } from "lucide-react";
import { useState } from "react";

const REMINDER_MESSAGE = `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh,

This is a kind reminder that the Quran class fee is pending. We kindly request you to make the payment at your earliest convenience to continue supporting the classes.

If you have already made the payment, please disregard this message.

جَزَاكُمُ اللَّهُ خَيْرًا

for your support and cooperation.`;

function StatCard({
  label,
  value,
  sub,
  color,
  index,
}: {
  label: string;
  value: string;
  sub?: string;
  color: string;
  index: number;
}) {
  return (
    <div
      className="bg-card rounded-xl p-4 card-elevated fade-in"
      style={{
        borderTop: `3px solid ${color}`,
        animationDelay: `${index * 0.1}s`,
      }}
      data-ocid={`stat_card.item.${index + 1}`}
    >
      <p className="text-xs text-muted-foreground font-body uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className="font-display font-bold text-2xl text-foreground">{value}</p>
      {sub && (
        <p className="text-xs text-muted-foreground font-body mt-0.5">{sub}</p>
      )}
    </div>
  );
}

function PaymentReminderSection({
  pendingStudents,
}: {
  pendingStudents: Student[];
}) {
  const [copied, setCopied] = useState(false);
  const [reminderCardFor, setReminderCardFor] = useState<Student | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(REMINDER_MESSAGE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  if (pendingStudents.length === 0) return null;

  return (
    <>
      <div
        className="rounded-xl overflow-hidden fade-in"
        style={{ animationDelay: "0.25s" }}
        data-ocid="payment_reminder_section"
      >
        {/* Header */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.55 0.22 25 / 0.12), oklch(0.55 0.22 25 / 0.06))",
            borderLeft: "3px solid oklch(0.55 0.22 25)",
          }}
        >
          <Bell
            size={16}
            style={{ color: "oklch(0.55 0.22 25)", flexShrink: 0 }}
          />
          <p className="font-display font-semibold text-foreground text-sm flex-1">
            Payment Reminder
          </p>
          <Badge
            variant="outline"
            className="text-xs font-body"
            style={{
              borderColor: "oklch(0.55 0.22 25 / 0.4)",
              color: "oklch(0.55 0.22 25)",
            }}
          >
            {pendingStudents.length} pending
          </Badge>
        </div>

        {/* Reminder message card */}
        <div className="bg-card border border-border rounded-b-xl p-4 space-y-3">
          <p className="text-xs text-muted-foreground font-body">
            Copy this message to send to students with overdue payments:
          </p>

          {/* Message box — Arabic greeting + English body */}
          <div
            className="rounded-lg p-4"
            style={{
              background: "oklch(var(--muted) / 0.6)",
              border: "1px solid oklch(0.73 0.18 85.5 / 0.2)",
            }}
            data-ocid="reminder.message_box"
          >
            <p
              className="font-display text-sm text-foreground whitespace-pre-line text-center"
              style={{ fontFamily: "'Cairo', serif", lineHeight: "2.2" }}
            >
              {REMINDER_MESSAGE}
            </p>
          </div>

          <Button
            type="button"
            className="w-full transition-smooth"
            onClick={handleCopy}
            data-ocid="reminder.copy_button"
            style={
              copied
                ? { background: "oklch(0.45 0.15 152.5)" }
                : {
                    background:
                      "linear-gradient(135deg, oklch(0.38 0.15 152.5), oklch(0.45 0.15 152.5))",
                  }
            }
          >
            {copied ? (
              <>
                <Check size={16} className="mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy size={16} className="mr-2" />
                Copy Reminder Message
              </>
            )}
          </Button>

          {/* Per-student image buttons */}
          {pendingStudents.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <p className="text-xs font-body text-muted-foreground font-semibold uppercase tracking-wide">
                Save reminder as image:
              </p>
              {pendingStudents.map((s, i) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between gap-2 rounded-lg px-3 py-2"
                  style={{ background: "oklch(0.55 0.22 25 / 0.05)" }}
                  data-ocid={`reminder.student_row.${i + 1}`}
                >
                  <span className="text-sm font-body font-semibold text-foreground truncate">
                    {s.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setReminderCardFor(s)}
                    className="flex items-center gap-1.5 text-xs font-body font-semibold px-3 py-1.5 rounded-full border transition-smooth flex-shrink-0"
                    style={{
                      borderColor: "oklch(0.45 0.15 152.5 / 0.4)",
                      color: "oklch(0.45 0.15 152.5)",
                    }}
                    data-ocid={`reminder.save_image_button.${i + 1}`}
                  >
                    <ImageIcon size={12} />
                    Save as Image
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reminder Card modal */}
      <Dialog
        open={!!reminderCardFor}
        onOpenChange={(o) => !o && setReminderCardFor(null)}
      >
        <DialogContent
          className="mx-4 rounded-xl max-w-xs"
          data-ocid="reminder.card_modal.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-base flex items-center gap-2">
              <ImageIcon size={16} className="text-primary" /> Reminder Image
            </DialogTitle>
          </DialogHeader>
          {reminderCardFor && (
            <div className="overflow-auto pb-2">
              <PaymentReminderCard studentName={reminderCardFor.name} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

export function HomePage() {
  const { summary } = useFinance();
  const { students } = useStudents();
  const navigate = useNavigate();
  const [showAccountCard, setShowAccountCard] = useState(false);

  const currentMonth = new Date().toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const pendingStudents = students.filter((s) => s.paymentStatus === "Pending");

  return (
    <Layout title="Dashboard">
      <div className="px-4 pt-4 pb-6 space-y-5 max-w-lg mx-auto w-full">
        {/* Bismillah Banner */}
        <IslamicBorder variant="full" className="bg-card fade-in">
          <div className="p-4 text-center">
            <p
              className="text-bismillah text-xl mb-1"
              style={{ color: "oklch(0.45 0.15 152.5)" }}
            >
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            <p className="text-xs text-muted-foreground font-body">
              In the name of Allah, the Most Gracious, the Most Merciful
            </p>
          </div>
        </IslamicBorder>

        {/* Welcome section */}
        <div
          className="rounded-xl overflow-hidden relative fade-in"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.38 0.15 152.5), oklch(0.45 0.15 152.5))",
            animationDelay: "0.1s",
          }}
          data-ocid="welcome_section"
        >
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <MosqueSilhouette className="w-40 h-20 text-white" />
          </div>
          <div className="p-5 relative z-10">
            <div className="flex items-start gap-3">
              <div
                className="w-14 h-14 rounded-full overflow-hidden border-2 flex-shrink-0"
                style={{ borderColor: "oklch(0.73 0.18 85.5 / 0.6)" }}
              >
                <img
                  src="/assets/images/app-logo.png"
                  alt="Thaiseerul Quran"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-display font-bold text-white text-lg leading-tight">
                  Thaiseerul Quran
                </h2>
                <p className="text-white/70 text-sm font-body mt-0.5">
                  Learn Quran · Live Quran · Love Quran
                </p>
                <p
                  className="text-xs mt-1 font-body italic"
                  style={{ color: "oklch(0.73 0.18 85.5)" }}
                >
                  Knowledge is Light, Quran is Guidance
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Finance stats */}
        <div data-ocid="finance_summary_section">
          <div className="flex items-center gap-2 mb-3">
            <span style={{ color: "oklch(0.73 0.18 85.5)" }}>
              <GeometricStar className="w-4 h-4" />
            </span>
            <h3 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide">
              {currentMonth} Summary
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <StatCard
              label="Total Students"
              value={String(summary?.totalStudents ?? students.length)}
              sub="enrolled"
              color="oklch(0.45 0.15 152.5)"
              index={0}
            />
            <StatCard
              label="Expected (MVR)"
              value={`${summary?.totalExpected ?? 0}`}
              sub="this month"
              color="oklch(0.73 0.18 85.5)"
              index={1}
            />
            <StatCard
              label="Collected (MVR)"
              value={`${summary?.totalPaid ?? 0}`}
              sub={`${summary?.paidStudents ?? 0} paid`}
              color="oklch(0.55 0.18 152.5)"
              index={2}
            />
            <StatCard
              label="Pending (MVR)"
              value={`${summary?.totalPending ?? 0}`}
              sub={`${summary?.pendingStudents ?? 0} pending`}
              color="oklch(0.55 0.22 25)"
              index={3}
            />
          </div>
        </div>

        {/* Payment Reminder — shown when there are pending students */}
        <PaymentReminderSection pendingStudents={pendingStudents} />

        {/* Quick actions */}
        <div data-ocid="quick_actions_section">
          <IslamicBorder variant="section">
            <h3 className="font-display font-semibold text-foreground text-sm uppercase tracking-wide mb-3">
              Quick Actions
            </h3>
          </IslamicBorder>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                label: "Manage Students",
                path: "/students",
                icon: <span className="text-2xl">👥</span>,
              },
              {
                label: "Mark Attendance",
                path: "/attendance",
                icon: <span className="text-2xl">📅</span>,
              },
              {
                label: "View Finance",
                path: "/finance",
                icon: <span className="text-2xl">💰</span>,
              },
              {
                label: "Settings",
                path: "/settings",
                icon: <span className="text-2xl">⚙️</span>,
              },
            ].map(({ label, path, icon }, i) => (
              <button
                type="button"
                key={path}
                onClick={() =>
                  navigate({
                    to: path as
                      | "/students"
                      | "/attendance"
                      | "/finance"
                      | "/settings",
                  })
                }
                className="bg-card rounded-xl p-4 card-elevated flex flex-col items-center gap-2 hover:bg-secondary transition-smooth active:scale-95 fade-in"
                style={{ animationDelay: `${i * 0.08}s` }}
                data-ocid={`quick_action.item.${i + 1}`}
              >
                {icon}
                <span className="text-xs font-body font-semibold text-foreground text-center leading-tight">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Owner info + Share Account Details */}
        <div
          className="rounded-xl p-4 gold-highlight fade-in"
          style={{ animationDelay: "0.3s" }}
          data-ocid="owner_info_section"
        >
          <div className="flex items-center gap-2 mb-2">
            <span style={{ color: "oklch(0.73 0.18 85.5)" }}>
              <CrescentMoon className="w-4 h-4" />
            </span>
            <p className="font-display font-semibold text-foreground text-sm flex-1">
              Teacher Info
            </p>
            <button
              type="button"
              onClick={() => setShowAccountCard(true)}
              className="flex items-center gap-1.5 text-xs font-body font-semibold px-3 py-1.5 rounded-full border transition-smooth"
              style={{
                borderColor: "oklch(0.73 0.18 85.5 / 0.5)",
                color: "oklch(0.55 0.18 85.5)",
              }}
              data-ocid="owner_info.share_account_button"
            >
              <Share2 size={12} />
              Share Account
            </button>
          </div>
          <div className="space-y-1 font-body text-sm">
            <p className="text-foreground font-semibold">Ahlaam Abdulla</p>
            <p className="text-muted-foreground">+960 7922347</p>
            <p className="text-muted-foreground text-xs mt-2">
              Account: Saudhulla khatim · 7703244990001
            </p>
          </div>
        </div>

        {/* Quran verse */}
        <div
          className="rounded-xl bg-card p-4 text-center card-elevated fade-in"
          style={{ animationDelay: "0.35s" }}
          data-ocid="quran_verse_section"
        >
          <span style={{ color: "oklch(0.73 0.18 85.5)" }}>
            <QuranBook className="w-6 h-6 mx-auto mb-2" />
          </span>
          <p
            className="text-base text-foreground font-semibold"
            style={{ fontFamily: "'Cairo', serif" }}
          >
            ﴿ عَلَّمَ الْقُرْآنَ ﴾
          </p>
          <p className="text-xs text-muted-foreground font-body mt-1">
            He taught the Quran. — Surah Ar-Rahman 55:2
          </p>
        </div>

        {/* Branding footer */}
        <p className="text-center text-xs text-muted-foreground font-body pt-2">
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </div>

      {/* Account Info Card Modal */}
      <Dialog open={showAccountCard} onOpenChange={setShowAccountCard}>
        <DialogContent
          className="mx-4 rounded-xl max-w-xs"
          data-ocid="account_info_modal.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-base flex items-center gap-2">
              <Share2 size={16} className="text-primary" /> Account Details
            </DialogTitle>
          </DialogHeader>
          <div className="overflow-auto pb-2">
            <AccountInfoCard />
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
