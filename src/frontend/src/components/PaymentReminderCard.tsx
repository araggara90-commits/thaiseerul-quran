import html2canvas from "html2canvas";
import { Check, Copy, Download, Share2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface PaymentReminderCardProps {
  studentName: string;
}

const HEADER_STAR_POSITIONS = [
  { key: "tl", top: 8, left: 8 },
  { key: "tr", top: 8, right: 8 },
] as const;
const CLOSING_STAR_KEYS = [
  "cs0",
  "cs1",
  "cs2",
  "cs3",
  "cs4",
  "cs5",
  "cs6",
] as const;

const ACCOUNT_NAME = "Saudhulla khatim";
const ACCOUNT_NUMBER = "7703244990001";

function IslamicStar({ size = 16, color = "#d4af37" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  );
}

// Viber brand icon
function ViberIcon({ size = 15 }: { size?: number }) {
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

export function PaymentReminderCard({ studentName }: PaymentReminderCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const fullMessage = `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh,

Dear ${studentName},

This is a kind reminder that the Quran class fee of 250 MVR is pending. We kindly request you to make the payment at your earliest convenience to continue supporting the classes.

Account Name: ${ACCOUNT_NAME}
Account Number: ${ACCOUNT_NUMBER}

If you have already made the payment, please disregard this message.

جَزَاكُمُ اللَّهُ خَيْرًا`;

  const captureCard = async (): Promise<Blob | null> => {
    if (!cardRef.current) return null;
    const canvas = await html2canvas(cardRef.current, {
      useCORS: true,
      scale: 2,
      logging: false,
      backgroundColor: "#ffffff",
    });
    return new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/png"),
    );
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const blob = await captureCard();
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `payment-reminder-${studentName.replace(/\s+/g, "-").toLowerCase()}.png`;
      link.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    setSharing(true);
    try {
      const blob = await captureCard();
      if (!blob) return;
      const fileName = `payment-reminder-${studentName.replace(/\s+/g, "-").toLowerCase()}.png`;
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Quran Class Payment Reminder",
          text: `Payment reminder for ${studentName}`,
        });
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);
      }
    } finally {
      setSharing(false);
    }
  };

  const handleViber = () => {
    const message = encodeURIComponent(fullMessage);
    window.open(`viber://send?text=${message}`, "_blank");
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(fullMessage);
      setCopiedMessage(true);
      toast.success("Reminder message copied!");
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      toast.error("Could not copy message");
    }
  };

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(
        `Account Name: ${ACCOUNT_NAME}\nAccount Number: ${ACCOUNT_NUMBER}`,
      );
      setCopiedAccount(true);
      toast.success("Account details copied!");
      setTimeout(() => setCopiedAccount(false), 2500);
    } catch {
      toast.error("Could not copy account details");
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Card for export */}
      <div
        ref={cardRef}
        style={{
          width: 360,
          background: "#ffffff",
          borderRadius: 18,
          overflow: "hidden",
          fontFamily: "'Poppins', 'Segoe UI', sans-serif",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          border: "1px solid rgba(212,175,55,0.25)",
        }}
      >
        {/* Top gold border */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)",
          }}
        />

        {/* Green Header */}
        <div
          style={{
            background:
              "linear-gradient(160deg, #0f3d25 0%, #1a5c38 50%, #2d7d52 100%)",
            padding: "20px 24px 16px",
            textAlign: "center",
            position: "relative",
          }}
        >
          {/* Corner stars */}
          {HEADER_STAR_POSITIONS.map(({ key, ...pos }) => (
            <div
              key={key}
              style={{ position: "absolute", ...pos, opacity: 0.45 }}
            >
              <IslamicStar size={16} />
            </div>
          ))}

          {/* Bismillah — Arabic script, Cairo font */}
          <p
            style={{
              fontSize: 18,
              color: "#d4af37",
              margin: "0 0 6px",
              lineHeight: 1.9,
              direction: "rtl",
              letterSpacing: 1,
              fontWeight: 700,
              fontFamily: "'Cairo', serif",
            }}
          >
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>

          <div
            style={{
              height: 1,
              background:
                "linear-gradient(90deg, transparent, #d4af37, transparent)",
              margin: "6px 24px 8px",
              opacity: 0.7,
            }}
          />

          {/* English greeting */}
          <p
            style={{
              fontSize: 10.5,
              color: "rgba(255,255,255,0.85)",
              margin: "0 0 6px",
              letterSpacing: 0.3,
              fontStyle: "italic",
            }}
          >
            Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh
          </p>

          <p
            style={{
              fontSize: 12,
              color: "#ffffff",
              margin: 0,
              letterSpacing: 2.5,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            THAISEERUL QURAN
          </p>
          <p
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.5)",
              margin: "3px 0 0",
            }}
          >
            Payment Reminder
          </p>
        </div>

        {/* Gold/Green strip */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #2d7d52)",
          }}
        />

        {/* Body */}
        <div style={{ padding: "20px 24px 16px", background: "#fafaf8" }}>
          {/* Student name pill */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <span
              style={{
                display: "inline-block",
                background: "rgba(26,92,56,0.09)",
                border: "1px solid rgba(26,92,56,0.22)",
                borderRadius: 20,
                padding: "5px 18px",
                fontSize: 13,
                color: "#1a5c38",
                fontWeight: 700,
                letterSpacing: 0.3,
              }}
            >
              Dear {studentName}
            </span>
          </div>

          {/* Reminder body — English */}
          <p
            style={{
              fontSize: 12,
              color: "#374151",
              lineHeight: 1.85,
              margin: "0 0 12px",
              textAlign: "center",
            }}
          >
            This is a kind reminder that the Quran class fee is pending. We
            kindly request you to make the payment at your earliest convenience
            to continue supporting the classes.
          </p>

          {/* Amount highlight */}
          <div
            style={{
              textAlign: "center",
              margin: "0 0 12px",
              padding: "10px 16px",
              background: "rgba(26,92,56,0.07)",
              borderRadius: 10,
              border: "1px dashed rgba(26,92,56,0.2)",
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: "#9ca3af",
                margin: "0 0 4px",
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              Fee Amount Due
            </p>
            <p
              style={{
                fontSize: 22,
                color: "#c9991a",
                fontWeight: 900,
                margin: 0,
                letterSpacing: 1,
              }}
            >
              250 MVR
            </p>
          </div>

          {/* Account Information section */}
          <div
            style={{
              margin: "0 0 12px",
              padding: "14px 16px",
              background: "rgba(26,92,56,0.05)",
              borderRadius: 10,
              border: "1px solid rgba(26,92,56,0.15)",
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: "#6b7280",
                margin: "0 0 10px",
                textTransform: "uppercase",
                letterSpacing: 1.5,
                fontWeight: 700,
                textAlign: "center",
              }}
            >
              Account Information
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: "#9ca3af",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Account Name
              </span>
              <span style={{ fontSize: 13, color: "#1a5c38", fontWeight: 700 }}>
                {ACCOUNT_NAME}
              </span>
            </div>
            <div
              style={{
                height: 1,
                background: "rgba(26,92,56,0.12)",
                marginBottom: 6,
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  color: "#9ca3af",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}
              >
                Account Number
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: "#c9991a",
                  fontWeight: 800,
                  letterSpacing: 1,
                  fontFamily: "monospace",
                }}
              >
                {ACCOUNT_NUMBER}
              </span>
            </div>
          </div>

          <p
            style={{
              fontSize: 11,
              color: "#6b7280",
              textAlign: "center",
              margin: "0 0 16px",
              fontStyle: "italic",
            }}
          >
            If you have already made the payment, please disregard this message.
          </p>

          {/* Arabic closing — جَزَاكُمُ اللَّهُ خَيْرًا */}
          <div
            style={{
              textAlign: "center",
              padding: "14px 12px 12px",
              background: "linear-gradient(135deg, #0f3d25, #1a5c38)",
              borderRadius: 12,
              marginBottom: 12,
            }}
          >
            <p
              style={{
                fontSize: 21,
                color: "#d4af37",
                margin: "0 0 6px",
                direction: "rtl",
                lineHeight: 1.7,
                letterSpacing: 1,
                fontWeight: 700,
                fontFamily: "'Cairo', serif",
              }}
            >
              جَزَاكُمُ اللَّهُ خَيْرًا
            </p>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.65)",
                margin: 0,
                letterSpacing: 0.3,
              }}
            >
              for your support and cooperation.
            </p>
          </div>

          {/* Stars */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 5,
              marginTop: 4,
            }}
          >
            {CLOSING_STAR_KEYS.map((k, i) => (
              <IslamicStar
                key={k}
                size={i === 3 ? 11 : 8}
                color={i === 3 ? "#d4af37" : "rgba(212,175,55,0.5)"}
              />
            ))}
          </div>
        </div>

        {/* Bottom separator */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)",
            opacity: 0.75,
          }}
        />

        {/* Footer */}
        <div
          style={{
            background: "linear-gradient(135deg, #0f3d25, #1a5c38)",
            padding: "12px 24px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.5)",
              margin: 0,
              letterSpacing: 0.5,
            }}
          >
            Thaiseerul Quran · Ahlaam Abdulla · +960 7922347
          </p>
        </div>

        {/* Bottom gold border */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)",
          }}
        />
      </div>

      {/* Copy buttons */}
      <div className="flex gap-2 w-full max-w-[360px]">
        <button
          type="button"
          onClick={handleCopyMessage}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-full font-body font-semibold text-xs transition-smooth"
          style={{
            background: "transparent",
            border: "1.5px solid #1a5c38",
            color: "#1a5c38",
          }}
          data-ocid="reminder_card.copy_message_button"
        >
          {copiedMessage ? <Check size={13} /> : <Copy size={13} />}
          {copiedMessage ? "Copied!" : "Copy Message"}
        </button>
        <button
          type="button"
          onClick={handleCopyAccount}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-full font-body font-semibold text-xs transition-smooth"
          style={{
            background: "transparent",
            border: "1.5px solid #d4af37",
            color: "#9a7a1a",
          }}
          data-ocid="reminder_card.copy_account_button"
        >
          {copiedAccount ? <Check size={13} /> : <Copy size={13} />}
          {copiedAccount ? "Copied!" : "Copy Account"}
        </button>
      </div>

      {/* Share/Download/Viber buttons */}
      <div className="flex gap-2 flex-wrap justify-center">
        <button
          type="button"
          onClick={handleShare}
          disabled={sharing || downloading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth disabled:opacity-60"
          style={{ background: "linear-gradient(135deg, #1a5c38, #2d7d52)" }}
          data-ocid="reminder_card.share_button"
        >
          <Share2 size={15} />
          {sharing ? "Sharing…" : "Share Image"}
        </button>
        <button
          type="button"
          onClick={handleViber}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth"
          style={{ background: "#7360f2" }}
          data-ocid="reminder_card.viber_button"
        >
          <ViberIcon size={15} />
          Viber
        </button>
        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading || sharing}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-sm transition-smooth disabled:opacity-60"
          style={{
            background: "transparent",
            border: "1.5px solid #1a5c38",
            color: "#1a5c38",
          }}
          data-ocid="reminder_card.download_button"
        >
          <Download size={15} />
          {downloading ? "Saving…" : "Download"}
        </button>
      </div>
    </div>
  );
}
