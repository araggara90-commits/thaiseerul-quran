import { IslamicBorder } from "@/components/IslamicBorder";
import {
  CrescentMoon,
  MosqueSilhouette,
  QuranBook,
} from "@/components/IslamicIcons";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";

export function LoginPage() {
  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const focusIndex = (idx: number) => {
    if (idx >= 0 && idx < 4) inputRefs[idx].current?.focus();
  };

  const handleChange = (idx: number, val: string) => {
    const digit = val.replace(/\D/g, "").slice(-1);
    const newDigits = [...digits];
    newDigits[idx] = digit;
    setDigits(newDigits);
    setError("");

    if (digit && idx < 3) {
      focusIndex(idx + 1);
    }

    if (digit && idx === 3) {
      const pin = [...newDigits.slice(0, 3), digit].join("");
      if (pin.length === 4) submitPin(pin);
    }
  };

  const handleKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (digits[idx]) {
        const newDigits = [...digits];
        newDigits[idx] = "";
        setDigits(newDigits);
        setError("");
      } else if (idx > 0) {
        const newDigits = [...digits];
        newDigits[idx - 1] = "";
        setDigits(newDigits);
        setError("");
        focusIndex(idx - 1);
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      focusIndex(idx - 1);
    } else if (e.key === "ArrowRight" && idx < 3) {
      focusIndex(idx + 1);
    } else if (e.key === "Enter") {
      const pin = digits.join("");
      if (pin.length === 4) submitPin(pin);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);
    if (pasted.length === 4) {
      setDigits(pasted.split(""));
      setError("");
      inputRefs[3].current?.focus();
      submitPin(pasted);
    }
  };

  const handleNumpadDigit = (d: string) => {
    const firstEmpty = digits.findIndex((v) => v === "");
    const idx = firstEmpty === -1 ? 3 : firstEmpty;
    const newDigits = [...digits];
    newDigits[idx] = d;
    setDigits(newDigits);
    setError("");
    focusIndex(Math.min(idx + 1, 3));

    if (idx === 3) {
      const pin = newDigits.join("");
      if (!newDigits.includes("")) submitPin(pin);
    }
  };

  const handleNumpadDelete = () => {
    const lastFilled = [...digits].reverse().findIndex((v) => v !== "");
    if (lastFilled === -1) return;
    const idx = 3 - lastFilled;
    const newDigits = [...digits];
    newDigits[idx] = "";
    setDigits(newDigits);
    setError("");
    focusIndex(idx);
  };

  const submitPin = async (pin: string) => {
    setIsLoading(true);
    const ok = await login(pin);
    setIsLoading(false);
    if (ok) {
      navigate({ to: "/home" });
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setDigits(["", "", "", ""]);
      setError("Incorrect PIN — please try again");
      focusIndex(0);
    }
  };

  const numpadKeys = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "",
    "0",
    "⌫",
  ];

  return (
    <div className="min-h-screen flex flex-col islamic-header-gradient relative overflow-hidden">
      {/* Geometric diagonal pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(1 0 0 / 0.03) 0, oklch(1 0 0 / 0.03) 1px, transparent 1px, transparent 14px), repeating-linear-gradient(-45deg, oklch(1 0 0 / 0.03) 0, oklch(1 0 0 / 0.03) 1px, transparent 1px, transparent 14px)",
        }}
      />

      {/* Mosque silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 opacity-[0.08] pointer-events-none select-none">
        <MosqueSilhouette className="w-full h-28 text-white" />
      </div>

      {/* Decorative crescents */}
      <div className="absolute top-6 right-6 opacity-20 pointer-events-none">
        <CrescentMoon className="w-10 h-10 text-accent" />
      </div>
      <div className="absolute top-8 left-6 opacity-15 pointer-events-none">
        <CrescentMoon className="w-6 h-6 text-white" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 py-10 relative z-10">
        {/* Logo + Branding */}
        <div className="flex flex-col items-center mb-7 fade-in">
          {/* App icon */}
          <div
            className="w-24 h-24 rounded-full overflow-hidden border-4 mb-4 shadow-2xl"
            style={{ borderColor: "oklch(0.73 0.18 85.5)" }}
          >
            <img
              src="/assets/images/app-logo.png"
              alt="Thaiseerul Quran Logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* App name */}
          <h1 className="font-display font-bold text-3xl text-white text-center tracking-wide">
            Thaiseerul Quran
          </h1>
          <p
            className="font-semibold text-lg mt-1 text-center"
            style={{
              color: "oklch(0.73 0.18 85.5)",
              fontFamily: "'Cairo', serif",
            }}
          >
            تيسير القرآن
          </p>

          {/* Bismillah pill */}
          <div
            className="mt-4 px-6 py-2 rounded-full flex items-center gap-2"
            style={{
              background: "oklch(1 0 0 / 0.1)",
              border: "1px solid oklch(0.73 0.18 85.5 / 0.55)",
              boxShadow: "0 0 12px oklch(0.73 0.18 85.5 / 0.15)",
            }}
          >
            <QuranBook className="w-4 h-4 gold-accent" />
            <p
              className="text-bismillah text-base"
              style={{ color: "oklch(0.73 0.18 85.5)" }}
            >
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
          </div>
        </div>

        {/* PIN Card */}
        <IslamicBorder
          variant="full"
          className="w-full max-w-sm bg-card shadow-2xl slide-up"
        >
          <div className="p-6 pb-5">
            {/* Card heading */}
            <div className="flex items-center justify-center gap-2 mb-5">
              <CrescentMoon className="w-4 h-4 gold-accent" />
              <p
                className="font-semibold text-foreground text-center text-sm"
                style={{ fontFamily: "'Cairo', serif" }}
              >
                أدخل رمز المشرف
              </p>
              <CrescentMoon className="w-4 h-4 gold-accent" />
            </div>
            <p className="text-muted-foreground text-xs text-center font-body -mt-3 mb-5">
              Enter Admin PIN
            </p>

            {/* Individual digit boxes */}
            <div
              className={`flex gap-3 justify-center mb-4 ${shake ? "animate-[shake_0.5s_ease-in-out]" : ""}`}
              data-ocid="login.pin_input"
              aria-label="PIN input boxes"
              onPaste={handlePaste}
            >
              {(["pin-1", "pin-2", "pin-3", "pin-4"] as const).map((key, i) => {
                const d = digits[i];
                return (
                  <input
                    key={key}
                    ref={inputRefs[i]}
                    type="password"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={d}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    onFocus={(e) => e.target.select()}
                    disabled={isLoading}
                    className={`w-14 h-16 text-center text-2xl font-display font-bold rounded-xl border-2 outline-none transition-smooth
                    bg-background text-foreground caret-transparent
                    focus:border-primary focus:shadow-[0_0_0_3px_oklch(0.45_0.15_152.5/0.15)]
                    disabled:opacity-50
                    ${d ? "border-primary bg-primary/5" : "border-input"}`}
                    style={
                      d
                        ? {}
                        : {
                            borderColor: "oklch(0.73 0.18 85.5 / 0.3)",
                          }
                    }
                    aria-label={`PIN digit ${i + 1}`}
                    data-ocid={`login.pin_digit_${i + 1}`}
                    autoComplete="off"
                    data-autofocus={i === 0 ? "true" : undefined}
                  />
                );
              })}
            </div>

            {/* Error message */}
            {error && (
              <div
                className="text-center mb-4 fade-in"
                data-ocid="login.error_state"
              >
                <p
                  className="text-sm font-body font-bold"
                  style={{ color: "oklch(0.55 0.22 25)" }}
                >
                  {error}
                </p>
              </div>
            )}

            {/* Numpad */}
            <div className="grid grid-cols-3 gap-2.5" data-ocid="login.numpad">
              {numpadKeys.map((key) => {
                if (key === "") {
                  return <div key="empty" aria-hidden="true" />;
                }
                const isDelete = key === "⌫";
                return (
                  <button
                    type="button"
                    key={isDelete ? "delete" : `digit-${key}`}
                    onClick={() =>
                      isDelete ? handleNumpadDelete() : handleNumpadDigit(key)
                    }
                    disabled={isLoading}
                    className={`h-13 py-3 rounded-xl font-display font-bold text-xl transition-smooth active:scale-95
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
                      ${
                        isDelete
                          ? "bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          : "bg-secondary text-foreground hover:bg-primary/10 hover:text-primary active:bg-primary/20"
                      }
                    `}
                    style={
                      !isDelete
                        ? {
                            boxShadow:
                              "0 1px 0 oklch(0.73 0.18 85.5 / 0.2), 0 2px 4px oklch(0 0 0 / 0.06)",
                          }
                        : {}
                    }
                    aria-label={isDelete ? "Delete digit" : `Digit ${key}`}
                    data-ocid={
                      isDelete
                        ? "login.delete_button"
                        : `login.digit_${key}_button`
                    }
                  >
                    {key}
                  </button>
                );
              })}
            </div>

            {/* Loading spinner */}
            {isLoading && (
              <div
                className="flex justify-center mt-4 fade-in"
                data-ocid="login.loading_state"
              >
                <div
                  className="w-6 h-6 rounded-full border-2 border-t-transparent animate-spin"
                  style={{ borderColor: "oklch(0.45 0.15 152.5)" }}
                  aria-label="Verifying PIN..."
                />
              </div>
            )}
          </div>
        </IslamicBorder>

        {/* Hint */}
        <p className="text-white/40 text-xs font-body mt-5 text-center">
          Default PIN: 4411 • Change in Settings
        </p>
      </div>

      {/* Shake keyframe */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-6px); }
          30% { transform: translateX(6px); }
          45% { transform: translateX(-4px); }
          60% { transform: translateX(4px); }
          75% { transform: translateX(-2px); }
          90% { transform: translateX(2px); }
        }
      `}</style>
    </div>
  );
}
