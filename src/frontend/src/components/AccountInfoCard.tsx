import html2canvas from "html2canvas";
import { Check, Copy, Download, Share2 } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

const CORNER_POSITIONS = [
  { key: "tl", top: 8, left: 8, big: true },
  { key: "tr", top: 8, right: 8, big: true },
  { key: "bl", bottom: 10, left: 10, big: false },
  { key: "br", bottom: 10, right: 10, big: false },
] as const;

const DIAMOND_KEYS = [
  "k0",
  "k1",
  "k2",
  "k3",
  "k4",
  "k5",
  "k6",
  "k7",
  "k8",
  "k9",
  "k10",
] as const;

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

const ACCOUNT_NAME = "Saudhulla khatim";
const ACCOUNT_NUMBER = "7703244990001";

export function AccountInfoCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copiedName, setCopiedName] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState(false);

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
      link.download = "thaiseerul-quran-account-details.png";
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
      const file = new File([blob], "account-info.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Thaiseerul Quran — Account Details",
          text: "Payment account details for Thaiseerul Quran class.",
        });
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "account-info.png";
        link.click();
        URL.revokeObjectURL(url);
      }
    } finally {
      setSharing(false);
    }
  };

  const handleViber = () => {
    const text = `Thaiseerul Quran — Account Details\n\nAccount Name: ${ACCOUNT_NAME}\nAccount Number: ${ACCOUNT_NUMBER}`;
    window.open(`viber://send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleCopyName = async () => {
    try {
      await navigator.clipboard.writeText(ACCOUNT_NAME);
      setCopiedName(true);
      toast.success("Account name copied!");
      setTimeout(() => setCopiedName(false), 2500);
    } catch {
      toast.error("Could not copy");
    }
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(ACCOUNT_NUMBER);
      setCopiedNumber(true);
      toast.success("Account number copied!");
      setTimeout(() => setCopiedNumber(false), 2500);
    } catch {
      toast.error("Could not copy");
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
            padding: "22px 24px 18px",
            textAlign: "center",
            position: "relative",
          }}
        >
          {/* Corner ornaments */}
          {CORNER_POSITIONS.map(({ key, big, ...pos }) => (
            <div
              key={key}
              style={{
                position: "absolute",
                ...pos,
                opacity: big ? 0.5 : 0.25,
              }}
            >
              <IslamicStar size={big ? 18 : 12} />
            </div>
          ))}

          {/* Bismillah — Arabic font */}
          <p
            style={{
              fontSize: 22,
              color: "#d4af37",
              margin: "0 0 4px",
              lineHeight: 1.7,
              direction: "rtl",
              letterSpacing: 1.5,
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
              margin: "8px 24px",
              opacity: 0.8,
            }}
          />

          <p
            style={{
              fontSize: 13,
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
              fontSize: 11,
              color: "rgba(255,255,255,0.55)",
              margin: "4px 0 0",
            }}
          >
            Bank Account Details
          </p>
        </div>

        {/* Gold/Green strip */}
        <div
          style={{
            height: 4,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #2d7d52)",
          }}
        />

        {/* Body */}
        <div style={{ padding: "24px 28px 20px", background: "#fafaf8" }}>
          {/* Stars row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 8,
              marginBottom: 20,
            }}
          >
            {(["st0", "st1", "st2", "st3", "st4"] as const).map((k) => (
              <IslamicStar key={k} size={13} />
            ))}
          </div>

          {/* Account Name box */}
          <div
            style={{
              textAlign: "center",
              marginBottom: 16,
              padding: "14px 16px",
              background: "rgba(26,92,56,0.06)",
              borderRadius: 12,
              border: "1px dashed rgba(26,92,56,0.22)",
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: "#6b7280",
                margin: "0 0 6px",
                textTransform: "uppercase",
                letterSpacing: 1.5,
                fontWeight: 700,
              }}
            >
              Account Name
            </p>
            <p
              style={{
                fontSize: 20,
                color: "#1a5c38",
                margin: 0,
                fontWeight: 800,
                letterSpacing: 0.5,
              }}
            >
              {ACCOUNT_NAME}
            </p>
          </div>

          {/* Account Number box — green gradient */}
          <div
            style={{
              textAlign: "center",
              padding: "18px 16px",
              background: "linear-gradient(135deg, #0f3d25, #1a5c38)",
              borderRadius: 12,
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: "rgba(255,255,255,0.6)",
                margin: "0 0 8px",
                textTransform: "uppercase",
                letterSpacing: 2,
                fontWeight: 700,
              }}
            >
              Account Number
            </p>
            <p
              style={{
                fontSize: 24,
                color: "#d4af37",
                margin: 0,
                fontWeight: 900,
                letterSpacing: 4,
                fontFamily: "monospace",
              }}
            >
              {ACCOUNT_NUMBER}
            </p>
          </div>

          {/* Diamond row */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 5,
              marginTop: 18,
            }}
          >
            {DIAMOND_KEYS.map((k, i) => (
              <div
                key={k}
                style={{
                  width: 5,
                  height: 5,
                  background: i === 5 ? "#d4af37" : "rgba(26,92,56,0.28)",
                  transform: "rotate(45deg)",
                }}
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
            Ahlaam Abdulla · +960 7922347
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
          onClick={handleCopyName}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-body font-semibold text-sm transition-smooth"
          style={{
            background: "transparent",
            border: "1.5px solid #d4af37",
            color: "#9a7a1a",
          }}
          data-ocid="account_info_card.copy_name_button"
        >
          {copiedName ? <Check size={14} /> : <Copy size={14} />}
          {copiedName ? "Copied!" : "Copy Name"}
        </button>
        <button
          type="button"
          onClick={handleCopyNumber}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-body font-semibold text-sm transition-smooth"
          style={{
            background: "transparent",
            border: "1.5px solid #d4af37",
            color: "#9a7a1a",
          }}
          data-ocid="account_info_card.copy_number_button"
        >
          {copiedNumber ? <Check size={14} /> : <Copy size={14} />}
          {copiedNumber ? "Copied!" : "Copy Number"}
        </button>
      </div>

      {/* Share/Viber/Download buttons */}
      <div className="flex gap-2 flex-wrap justify-center">
        <button
          type="button"
          onClick={handleShare}
          disabled={sharing || downloading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth disabled:opacity-60"
          style={{ background: "linear-gradient(135deg, #1a5c38, #2d7d52)" }}
          data-ocid="account_info_card.share_button"
        >
          <Share2 size={15} />
          {sharing ? "Sharing…" : "Share Image"}
        </button>
        <button
          type="button"
          onClick={handleViber}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth"
          style={{ background: "#7360f2" }}
          data-ocid="account_info_card.viber_button"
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
          data-ocid="account_info_card.download_button"
        >
          <Download size={15} />
          {downloading ? "Saving…" : "Download"}
        </button>
      </div>
    </div>
  );
}
