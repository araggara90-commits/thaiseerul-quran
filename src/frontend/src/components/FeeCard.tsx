import html2canvas from "html2canvas";
import { Download } from "lucide-react";
import { useRef, useState } from "react";

interface FeeCardProps {
  studentName: string;
  amount: number;
  dueDate: string;
}

const CORNER_POSITIONS = [
  { key: "tl", top: 8, left: 8, big: true },
  { key: "tr", top: 8, right: 8, big: true },
  { key: "bl", bottom: 12, left: 12, big: false },
  { key: "br", bottom: 12, right: 12, big: false },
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

function DiamondRow() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 5,
        padding: "3px 0",
      }}
    >
      {DIAMOND_KEYS.map((k, i) => (
        <div
          key={k}
          style={{
            width: 5,
            height: 5,
            background: i === 5 ? "#d4af37" : "rgba(212,175,55,0.45)",
            transform: "rotate(45deg)",
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}

function formatDueDate(raw: string): string {
  if (!raw) return raw;
  const d = new Date(`${raw}T00:00:00`);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function FeeCard({ studentName, amount, dueDate }: FeeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        useCORS: true,
        scale: 2,
        logging: false,
        backgroundColor: "#ffffff",
      });
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `fee-card-${studentName.replace(/\s+/g, "-").toLowerCase()}.png`;
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  const fields = [
    { label: "Student Name", value: studentName, highlight: false },
    { label: "Monthly Fee Amount", value: `${amount} MVR`, highlight: true },
    { label: "Due Date", value: formatDueDate(dueDate), highlight: false },
  ];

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
        {/* Outer gold top border line */}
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
          {/* Corner star ornaments */}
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

          {/* Bismillah — large, gold, Arabic, Cairo font */}
          <p
            style={{
              fontSize: 22,
              color: "#d4af37",
              margin: "0 0 4px",
              lineHeight: 1.7,
              letterSpacing: 1.5,
              direction: "rtl",
              fontWeight: 700,
              fontFamily: "'Cairo', serif",
            }}
          >
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>

          {/* Gold divider */}
          <div
            style={{
              height: 1,
              background:
                "linear-gradient(90deg, transparent, #d4af37, transparent)",
              margin: "8px 24px",
              opacity: 0.8,
            }}
          />

          {/* App name */}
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
              letterSpacing: 0.5,
            }}
          >
            Monthly Fee Receipt
          </p>
        </div>

        {/* Gold/Green gradient separator */}
        <div
          style={{
            height: 4,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #2d7d52)",
          }}
        />

        {/* White body */}
        <div style={{ padding: "22px 28px 18px", background: "#fafaf8" }}>
          {/* Crescent & stars decoration */}
          <div
            style={{
              textAlign: "center",
              marginBottom: 16,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span style={{ color: "#2d7d52", opacity: 0.5, fontSize: 18 }}>
              ☽
            </span>
            {(["s0", "s1", "s2"] as const).map((k) => (
              <IslamicStar key={k} size={9} color="rgba(212,175,55,0.6)" />
            ))}
            <span style={{ color: "#2d7d52", opacity: 0.5, fontSize: 18 }}>
              ☾
            </span>
          </div>

          {/* Receipt label */}
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <span
              style={{
                display: "inline-block",
                background: "rgba(26,92,56,0.07)",
                border: "1px solid rgba(26,92,56,0.18)",
                borderRadius: 20,
                padding: "3px 14px",
                fontSize: 10,
                color: "#1a5c38",
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Fee Receipt
            </span>
          </div>

          {/* Fields */}
          {fields.map(({ label, value, highlight }) => (
            <div
              key={label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "11px 0",
                borderBottom: "1px dashed rgba(26,92,56,0.18)",
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: "#6b7280",
                  fontWeight: 600,
                  letterSpacing: 0.3,
                  textTransform: "uppercase",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontSize: highlight ? 17 : 14,
                  color: highlight ? "#c9991a" : "#1a5c38",
                  fontWeight: 800,
                  maxWidth: 180,
                  textAlign: "right",
                }}
              >
                {value}
              </span>
            </div>
          ))}

          {/* Thank you line */}
          <p
            style={{
              textAlign: "center",
              fontSize: 11,
              color: "#9ca3af",
              margin: "14px 0 6px",
              fontStyle: "italic",
            }}
          >
            May Allah bless your learning journey.
          </p>

          <DiamondRow />
        </div>

        {/* Bottom separator */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)",
            opacity: 0.75,
          }}
        />

        {/* Green Footer */}
        <div
          style={{
            background: "linear-gradient(135deg, #0f3d25, #1a5c38)",
            padding: "13px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              letterSpacing: 0.4,
            }}
          >
            Ahlaam Abdulla · +960 7922347
          </p>
          <div style={{ display: "flex", gap: 4 }}>
            {(["fd0", "fd1", "fd2", "fd3"] as const).map((k) => (
              <div
                key={k}
                style={{
                  width: 4,
                  height: 4,
                  background: "#d4af37",
                  transform: "rotate(45deg)",
                  opacity: 0.65,
                }}
              />
            ))}
          </div>
        </div>

        {/* Outer gold bottom border line */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)",
          }}
        />
      </div>

      {/* Download Button */}
      <button
        type="button"
        onClick={handleDownload}
        disabled={downloading}
        className="flex items-center gap-2 px-6 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth disabled:opacity-60"
        style={{ background: "linear-gradient(135deg, #1a5c38, #2d7d52)" }}
        data-ocid="fee_card.download_button"
      >
        <Download size={15} />
        {downloading ? "Saving…" : "Download as Image"}
      </button>
    </div>
  );
}

// Standalone GeometricRow export for reuse
export function GeometricRow({ color = "oklch(0.73 0.18 85.5 / 0.5)" }) {
  return (
    <div className="flex items-center justify-center gap-2 py-0.5">
      {(["d1", "d2", "d3", "d4", "d5", "d6", "d7"] as const).map((k) => (
        <div
          key={k}
          style={{
            width: 6,
            height: 6,
            background: color,
            transform: "rotate(45deg)",
            flexShrink: 0,
          }}
        />
      ))}
    </div>
  );
}
