import { createActor } from "@/backend";
import { IslamicBorder } from "@/components/IslamicBorder";
import { CrescentMoon, QuranBook } from "@/components/IslamicIcons";
import { Layout } from "@/components/Layout";
import { PaymentReminderCard } from "@/components/PaymentReminderCard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/hooks/useAuth";
import { useStudents } from "@/hooks/useStudents";
import type { Student } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Check,
  Copy,
  Database,
  Download,
  ImageIcon,
  Key,
  LogOut,
  MessageCircle,
  RotateCcw,
  Trash2,
  Upload,
  User,
} from "lucide-react";

// Viber brand icon
function ViberIcon({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M11.4 0C5.5 0 1 4.3 1 9.6c0 2.8 1.2 5.3 3.2 7.1v3.8l3.5-1.9c1.1.3 2.4.5 3.7.5 5.9 0 10.4-4.3 10.4-9.6S17.3 0 11.4 0zm1 12.9l-2.5-2.7-4.9 2.7 5.4-5.7 2.5 2.7 4.9-2.7-5.4 5.7z" />
    </svg>
  );
}
import { useRef, useState } from "react";
import { toast } from "sonner";

const PAYMENT_REMINDER_AR = `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh,

This is a kind reminder that the Quran class fee of 250 MVR is pending. We kindly request you to make the payment at your earliest convenience to continue supporting the classes.

Account Name: Saudhulla khatim
Account Number: 7703244990001

If you have already made the payment, please disregard this message.

جَزَاكُمُ اللَّهُ خَيْرًا`;

// Section header component
function SectionHeader({
  icon,
  title,
  color = "primary",
}: {
  icon: React.ReactNode;
  title: string;
  color?: "primary" | "gold" | "red";
}) {
  const colorMap = {
    primary: "oklch(0.45 0.15 152.5)",
    gold: "oklch(0.73 0.18 85.5)",
    red: "oklch(0.55 0.22 25)",
  };
  return (
    <div className="flex items-center gap-2 mb-3">
      <span style={{ color: colorMap[color] }}>{icon}</span>
      <h3 className="font-display font-semibold text-foreground text-sm">
        {title}
      </h3>
    </div>
  );
}

export function SettingsPage() {
  const { logout, updatePin } = useAuth();
  const navigate = useNavigate();
  const { actor } = useActor(createActor);
  const { students } = useStudents();

  // Pending students for reminder
  const pendingStudents = students.filter((s) => s.paymentStatus === "Pending");

  // PIN change
  const [oldPin, setOldPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [pinLoading, setPinLoading] = useState(false);

  // Reset dialog
  const [showReset, setShowReset] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  // Backup/Restore state
  const [backupLoading, setBackupLoading] = useState(false);
  const [restoreLoading, setRestoreLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Reminder
  const [copiedReminder, setCopiedReminder] = useState(false);
  const [reminderCardStudent, setReminderCardStudent] =
    useState<Student | null>(null);

  // ── PIN Change ──────────────────────────────────────────────────────────────
  const handleChangePin = async () => {
    setPinError("");
    if (!oldPin || !newPin || !confirmPin) {
      setPinError("All fields are required");
      return;
    }
    if (newPin !== confirmPin) {
      setPinError("New PINs do not match");
      return;
    }
    if (!/^\d{4}$/.test(newPin)) {
      setPinError("PIN must be exactly 4 digits");
      return;
    }

    // Validate locally first
    const localOk = updatePin(oldPin, newPin);
    if (!localOk) {
      setPinError("Current PIN is incorrect");
      return;
    }

    // Sync to backend if actor available
    if (actor) {
      setPinLoading(true);
      try {
        await actor.updatePin(oldPin, newPin);
      } catch {
        // backend sync is best-effort; local already updated
      } finally {
        setPinLoading(false);
      }
    }

    toast.success("PIN updated successfully ✓");
    setOldPin("");
    setNewPin("");
    setConfirmPin("");
  };

  // ── Reset All Data ───────────────────────────────────────────────────────────
  const handleReset = async () => {
    setResetLoading(true);
    try {
      // Clear localStorage
      localStorage.removeItem("thaiseerul_students");
      localStorage.removeItem("thaiseerul_attendance");
      localStorage.removeItem("thaiseerul_auth");

      // Call backend reset
      if (actor) {
        await actor.resetAllData();
      }

      toast.success("All data has been reset to default");
    } catch {
      toast.error("Failed to reset data. Please try again.");
    } finally {
      setResetLoading(false);
      setShowReset(false);
    }
  };

  // ── Backup ───────────────────────────────────────────────────────────────────
  const handleBackup = async () => {
    setBackupLoading(true);
    try {
      let jsonData = "";

      if (actor) {
        jsonData = await actor.exportData();
      } else {
        // Fallback: export localStorage data
        const studs = localStorage.getItem("thaiseerul_students") ?? "[]";
        const attendance =
          localStorage.getItem("thaiseerul_attendance") ?? "[]";
        jsonData = JSON.stringify(
          {
            students: JSON.parse(studs),
            attendance: JSON.parse(attendance),
            exportDate: new Date().toISOString(),
          },
          null,
          2,
        );
      }

      const blob = new Blob([jsonData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "thaiseerul-quran-backup.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success("Backup downloaded successfully ✓");
    } catch {
      toast.error("Failed to create backup. Please try again.");
    } finally {
      setBackupLoading(false);
    }
  };

  // ── Restore ──────────────────────────────────────────────────────────────────
  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setRestoreLoading(true);
    try {
      const text = await file.text();

      // Validate JSON
      JSON.parse(text);

      if (actor) {
        const ok = await actor.importData(text);
        if (!ok) {
          toast.error("Invalid backup file format.");
          return;
        }
      } else {
        // Fallback: restore to localStorage
        const parsed = JSON.parse(text) as {
          students?: unknown[];
          attendance?: unknown[];
        };
        if (parsed.students) {
          localStorage.setItem(
            "thaiseerul_students",
            JSON.stringify(parsed.students),
          );
        }
        if (parsed.attendance) {
          localStorage.setItem(
            "thaiseerul_attendance",
            JSON.stringify(parsed.attendance),
          );
        }
      }

      toast.success("Data restored successfully ✓");
    } catch {
      toast.error("Invalid backup file. Please select a valid .json file.");
    } finally {
      setRestoreLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // ── Payment Reminder ─────────────────────────────────────────────────────────
  const handleCopyReminder = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_REMINDER_AR);
      setCopiedReminder(true);
      toast.success("Reminder message copied to clipboard");
      setTimeout(() => setCopiedReminder(false), 3000);
    } catch {
      toast.error("Could not copy text");
    }
  };

  const handleWhatsApp = (contact: string, _name: string) => {
    const phone = contact.replace(/\D/g, "");
    const message = encodeURIComponent(PAYMENT_REMINDER_AR);
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
  };

  const handleViber = (contact: string) => {
    const phone = contact.replace(/\D/g, "");
    const message = encodeURIComponent(PAYMENT_REMINDER_AR);
    window.open(`viber://chat?number=${phone}&text=${message}`, "_blank");
  };

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <Layout title="Settings">
      <div className="px-4 pt-4 pb-24 space-y-5 max-w-lg mx-auto w-full">
        {/* App info card */}
        <div
          className="rounded-xl p-4 text-center fade-in"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.38 0.15 152.5), oklch(0.45 0.15 152.5))",
          }}
          data-ocid="settings.app_info"
        >
          <div
            className="w-16 h-16 rounded-full overflow-hidden border-2 mx-auto mb-3"
            style={{ borderColor: "oklch(0.73 0.18 85.5 / 0.6)" }}
          >
            <img
              src="/assets/images/app-logo.png"
              alt="Thaiseerul Quran"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="font-display font-bold text-white text-lg">
            Thaiseerul Quran
          </h2>
          <p
            className="font-body text-white/70 text-sm"
            style={{ fontFamily: "'Cairo', serif" }}
          >
            تيسير القرآن
          </p>
          <p className="text-white/50 text-xs font-body mt-1">
            Admin Panel · v1.0
          </p>
        </div>

        {/* Teacher / Owner info */}
        <IslamicBorder variant="full" className="bg-card fade-in">
          <div className="p-4" data-ocid="settings.owner_info">
            <SectionHeader
              icon={<User className="w-4 h-4" />}
              title="Teacher Information"
              color="gold"
            />
            <div className="space-y-2 font-body text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-semibold text-foreground">
                  Ahlaam Abdulla
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Contact</span>
                <span className="font-semibold text-foreground">
                  +960 7922347
                </span>
              </div>
              <Separator className="my-1" />
              <div className="flex justify-between">
                <span className="text-muted-foreground">Account Name</span>
                <span className="font-semibold text-foreground">
                  Saudhulla khatim
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Account No.</span>
                <span className="font-semibold text-foreground text-xs">
                  7703244990001
                </span>
              </div>
            </div>
          </div>
        </IslamicBorder>

        {/* ── Payment Reminder ──────────────────────────────────────────────── */}
        <div
          className="bg-card rounded-xl p-4 card-elevated fade-in"
          style={{ animationDelay: "0.05s" }}
          data-ocid="settings.reminder_section"
        >
          <SectionHeader
            icon={<Bell className="w-4 h-4" />}
            title="Payment Reminder"
            color="gold"
          />

          {/* Reminder message preview */}
          <div
            className="rounded-lg p-3 mb-3 text-left"
            style={{
              background: "oklch(0.73 0.18 85.5 / 0.08)",
              borderLeft: "3px solid oklch(0.73 0.18 85.5)",
            }}
            data-ocid="settings.reminder_preview"
          >
            <p className="text-xs font-body text-foreground leading-relaxed whitespace-pre-line">
              {PAYMENT_REMINDER_AR}
            </p>
          </div>

          {/* Copy message button */}
          <Button
            type="button"
            variant="outline"
            className="w-full gap-2 mb-3"
            onClick={handleCopyReminder}
            data-ocid="settings.copy_reminder_button"
          >
            {copiedReminder ? <Check size={16} /> : <Copy size={16} />}
            {copiedReminder ? "Copied!" : "Copy Reminder Message"}
          </Button>

          {/* Pending students list */}
          {pendingStudents.length === 0 ? (
            <div
              className="text-center py-3"
              data-ocid="settings.reminder_empty_state"
            >
              <p className="text-xs text-muted-foreground font-body">
                🎉 All students have paid this month!
              </p>
            </div>
          ) : (
            <div className="space-y-2" data-ocid="settings.pending_list">
              <p className="text-xs text-muted-foreground font-body mb-2">
                Send reminder to pending students ({pendingStudents.length}):
              </p>
              {pendingStudents.map((student, idx) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between gap-2 p-2 rounded-lg"
                  style={{ background: "oklch(0.55 0.22 25 / 0.05)" }}
                  data-ocid={`settings.pending_student.${idx + 1}`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-body font-semibold text-foreground truncate">
                      {student.name}
                    </p>
                    <p className="text-xs text-muted-foreground font-body truncate">
                      {student.contact}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Badge
                      variant="outline"
                      className="text-xs"
                      style={{
                        borderColor: "oklch(0.55 0.22 25 / 0.4)",
                        color: "oklch(0.55 0.22 25)",
                      }}
                    >
                      Pending
                    </Badge>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="gap-1 h-7 px-2 text-xs"
                      style={{
                        borderColor: "oklch(0.45 0.15 152.5 / 0.4)",
                        color: "oklch(0.45 0.15 152.5)",
                      }}
                      onClick={() =>
                        handleWhatsApp(student.contact, student.name)
                      }
                      data-ocid={`settings.whatsapp_button.${idx + 1}`}
                    >
                      <MessageCircle size={12} />
                      WhatsApp
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="gap-1 h-7 px-2 text-xs text-white border-0"
                      style={{ background: "#7360f2" }}
                      onClick={() => handleViber(student.contact)}
                      data-ocid={`settings.viber_button.${idx + 1}`}
                    >
                      <ViberIcon size={12} />
                      Viber
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="gap-1 h-7 px-2 text-xs"
                      style={{
                        borderColor: "oklch(0.73 0.18 85.5 / 0.4)",
                        color: "oklch(0.55 0.18 85.5)",
                      }}
                      onClick={() => setReminderCardStudent(student)}
                      data-ocid={`settings.reminder_image_button.${idx + 1}`}
                    >
                      <ImageIcon size={12} />
                      Image
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Change PIN ───────────────────────────────────────────────────── */}
        <div
          className="bg-card rounded-xl p-4 card-elevated fade-in"
          style={{ animationDelay: "0.1s" }}
          data-ocid="settings.change_pin_section"
        >
          <SectionHeader
            icon={<Key className="w-4 h-4" />}
            title="Change PIN"
          />
          <div className="space-y-3">
            <div>
              <Label className="font-body text-xs mb-1 block">
                Current PIN
              </Label>
              <Input
                type="password"
                maxLength={4}
                placeholder="••••"
                value={oldPin}
                onChange={(e) => {
                  setOldPin(e.target.value);
                  setPinError("");
                }}
                className="font-mono tracking-widest"
                data-ocid="settings.current_pin_input"
              />
            </div>
            <div>
              <Label className="font-body text-xs mb-1 block">New PIN</Label>
              <Input
                type="password"
                maxLength={4}
                placeholder="••••"
                value={newPin}
                onChange={(e) => {
                  setNewPin(e.target.value);
                  setPinError("");
                }}
                className="font-mono tracking-widest"
                data-ocid="settings.new_pin_input"
              />
            </div>
            <div>
              <Label className="font-body text-xs mb-1 block">
                Confirm New PIN
              </Label>
              <Input
                type="password"
                maxLength={4}
                placeholder="••••"
                value={confirmPin}
                onChange={(e) => {
                  setConfirmPin(e.target.value);
                  setPinError("");
                }}
                className="font-mono tracking-widest"
                data-ocid="settings.confirm_pin_input"
              />
            </div>
            {pinError && (
              <p
                className="text-xs font-body"
                style={{ color: "oklch(0.55 0.22 25)" }}
                data-ocid="settings.pin_error_state"
              >
                {pinError}
              </p>
            )}
            <Button
              type="button"
              onClick={handleChangePin}
              disabled={pinLoading}
              className="w-full"
              style={{ background: "oklch(0.45 0.15 152.5)", color: "white" }}
              data-ocid="settings.change_pin_button"
            >
              {pinLoading ? "Updating…" : "Update PIN"}
            </Button>
          </div>
        </div>

        {/* ── Data Management ──────────────────────────────────────────────── */}
        <div
          className="bg-card rounded-xl p-4 card-elevated fade-in"
          style={{ animationDelay: "0.15s" }}
          data-ocid="settings.data_section"
        >
          <SectionHeader
            icon={<Database className="w-4 h-4" />}
            title="Data Management"
            color="gold"
          />
          <p className="text-xs text-muted-foreground font-body mb-3">
            Backup your data regularly. Restoring will overwrite all current
            records.
          </p>

          <div className="space-y-2">
            {/* Backup */}
            <Button
              type="button"
              variant="outline"
              className="w-full gap-2"
              onClick={handleBackup}
              disabled={backupLoading}
              data-ocid="settings.backup_button"
            >
              <Download size={16} />
              {backupLoading ? "Preparing backup…" : "Backup Data"}
            </Button>

            {/* Restore */}
            <Button
              type="button"
              variant="outline"
              className="w-full gap-2"
              onClick={() => fileInputRef.current?.click()}
              disabled={restoreLoading}
              data-ocid="settings.restore_button"
            >
              <Upload size={16} />
              {restoreLoading ? "Restoring…" : "Restore Data"}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={handleRestoreFile}
              data-ocid="settings.restore_file_input"
            />

            <Separator />

            {/* Reset */}
            <Button
              type="button"
              variant="destructive"
              className="w-full gap-2"
              onClick={() => setShowReset(true)}
              data-ocid="settings.reset_button"
            >
              <Trash2 size={16} />
              Reset All Data
            </Button>
          </div>
        </div>

        {/* ── About ────────────────────────────────────────────────────────── */}
        <div
          className="bg-card rounded-xl p-4 card-elevated fade-in"
          style={{ animationDelay: "0.2s" }}
          data-ocid="settings.about_section"
        >
          <SectionHeader
            icon={<CrescentMoon className="w-4 h-4" />}
            title="About"
            color="gold"
          />
          <div className="space-y-2 text-xs font-body text-muted-foreground">
            <div className="flex justify-between">
              <span>App Version</span>
              <span className="text-foreground font-semibold">v1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span>Monthly Fee</span>
              <span className="text-foreground font-semibold">250 MVR</span>
            </div>
            <div className="flex justify-between">
              <span>Default PIN</span>
              <span className="text-foreground font-semibold">4411</span>
            </div>
          </div>
        </div>

        {/* ── Logout ───────────────────────────────────────────────────────── */}
        <Button
          type="button"
          variant="outline"
          className="w-full gap-2 fade-in"
          style={{
            animationDelay: "0.25s",
            borderColor: "oklch(0.55 0.22 25 / 0.5)",
            color: "oklch(0.55 0.22 25)",
          }}
          onClick={handleLogout}
          data-ocid="settings.logout_button"
        >
          <LogOut size={16} />
          Logout
        </Button>

        {/* Branding */}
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

      {/* Reset confirmation dialog */}
      <AlertDialog open={showReset} onOpenChange={setShowReset}>
        <AlertDialogContent data-ocid="settings.reset_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              Reset All Data?
            </AlertDialogTitle>
            <AlertDialogDescription className="font-body">
              This will delete all student and attendance data and reset PIN to
              4411. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-ocid="settings.reset_cancel_button">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReset}
              disabled={resetLoading}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="settings.reset_confirm_button"
            >
              {resetLoading ? (
                <span className="flex items-center gap-2">
                  <RotateCcw size={14} className="animate-spin" />
                  Resetting…
                </span>
              ) : (
                "Reset Everything"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Reminder card modal */}
      <Dialog
        open={!!reminderCardStudent}
        onOpenChange={(o) => !o && setReminderCardStudent(null)}
      >
        <DialogContent
          className="mx-4 rounded-xl max-w-xs"
          data-ocid="settings.reminder_card_modal.dialog"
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
