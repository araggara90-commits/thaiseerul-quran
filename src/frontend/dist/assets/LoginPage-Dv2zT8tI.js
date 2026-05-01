import { r as reactExports, u as useAuth, a as useNavigate, j as jsxRuntimeExports } from "./index-B2WALqV8.js";
import { M as MosqueSilhouette, C as CrescentMoon, Q as QuranBook, I as IslamicBorder } from "./IslamicIcons-8clxouwJ.js";
function LoginPage() {
  const [digits, setDigits] = reactExports.useState(["", "", "", ""]);
  const [error, setError] = reactExports.useState("");
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [shake, setShake] = reactExports.useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const inputRefs = [
    reactExports.useRef(null),
    reactExports.useRef(null),
    reactExports.useRef(null),
    reactExports.useRef(null)
  ];
  const focusIndex = (idx) => {
    var _a;
    if (idx >= 0 && idx < 4) (_a = inputRefs[idx].current) == null ? void 0 : _a.focus();
  };
  const handleChange = (idx, val) => {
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
  const handleKeyDown = (idx, e) => {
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
  const handlePaste = (e) => {
    var _a;
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4);
    if (pasted.length === 4) {
      setDigits(pasted.split(""));
      setError("");
      (_a = inputRefs[3].current) == null ? void 0 : _a.focus();
      submitPin(pasted);
    }
  };
  const handleNumpadDigit = (d) => {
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
  const submitPin = async (pin) => {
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
    "⌫"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col islamic-header-gradient relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 pointer-events-none",
        style: {
          backgroundImage: "repeating-linear-gradient(45deg, oklch(1 0 0 / 0.03) 0, oklch(1 0 0 / 0.03) 1px, transparent 1px, transparent 14px), repeating-linear-gradient(-45deg, oklch(1 0 0 / 0.03) 0, oklch(1 0 0 / 0.03) 1px, transparent 1px, transparent 14px)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 opacity-[0.08] pointer-events-none select-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MosqueSilhouette, { className: "w-full h-28 text-white" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-6 right-6 opacity-20 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CrescentMoon, { className: "w-10 h-10 text-accent" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-8 left-6 opacity-15 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CrescentMoon, { className: "w-6 h-6 text-white" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center px-5 py-10 relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center mb-7 fade-in", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-24 h-24 rounded-full overflow-hidden border-4 mb-4 shadow-2xl",
            style: { borderColor: "oklch(0.73 0.18 85.5)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/images/app-logo.png",
                alt: "Thaiseerul Quran Logo",
                className: "w-full h-full object-cover"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl text-white text-center tracking-wide", children: "Thaiseerul Quran" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-semibold text-lg mt-1 text-center",
            style: {
              color: "oklch(0.73 0.18 85.5)",
              fontFamily: "'Cairo', serif"
            },
            children: "تيسير القرآن"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mt-4 px-6 py-2 rounded-full flex items-center gap-2",
            style: {
              background: "oklch(1 0 0 / 0.1)",
              border: "1px solid oklch(0.73 0.18 85.5 / 0.55)",
              boxShadow: "0 0 12px oklch(0.73 0.18 85.5 / 0.15)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(QuranBook, { className: "w-4 h-4 gold-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-bismillah text-base",
                  style: { color: "oklch(0.73 0.18 85.5)" },
                  children: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        IslamicBorder,
        {
          variant: "full",
          className: "w-full max-w-sm bg-card shadow-2xl slide-up",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 pb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CrescentMoon, { className: "w-4 h-4 gold-accent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-semibold text-foreground text-center text-sm",
                  style: { fontFamily: "'Cairo', serif" },
                  children: "أدخل رمز المشرف"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CrescentMoon, { className: "w-4 h-4 gold-accent" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs text-center font-body -mt-3 mb-5", children: "Enter Admin PIN" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `flex gap-3 justify-center mb-4 ${shake ? "animate-[shake_0.5s_ease-in-out]" : ""}`,
                "data-ocid": "login.pin_input",
                "aria-label": "PIN input boxes",
                onPaste: handlePaste,
                children: ["pin-1", "pin-2", "pin-3", "pin-4"].map((key, i) => {
                  const d = digits[i];
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      ref: inputRefs[i],
                      type: "password",
                      inputMode: "numeric",
                      pattern: "[0-9]*",
                      maxLength: 1,
                      value: d,
                      onChange: (e) => handleChange(i, e.target.value),
                      onKeyDown: (e) => handleKeyDown(i, e),
                      onFocus: (e) => e.target.select(),
                      disabled: isLoading,
                      className: `w-14 h-16 text-center text-2xl font-display font-bold rounded-xl border-2 outline-none transition-smooth
                    bg-background text-foreground caret-transparent
                    focus:border-primary focus:shadow-[0_0_0_3px_oklch(0.45_0.15_152.5/0.15)]
                    disabled:opacity-50
                    ${d ? "border-primary bg-primary/5" : "border-input"}`,
                      style: d ? {} : {
                        borderColor: "oklch(0.73 0.18 85.5 / 0.3)"
                      },
                      "aria-label": `PIN digit ${i + 1}`,
                      "data-ocid": `login.pin_digit_${i + 1}`,
                      autoComplete: "off",
                      "data-autofocus": i === 0 ? "true" : void 0
                    },
                    key
                  );
                })
              }
            ),
            error && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center mb-4 fade-in",
                "data-ocid": "login.error_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm font-body font-bold",
                    style: { color: "oklch(0.55 0.22 25)" },
                    children: error
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2.5", "data-ocid": "login.numpad", children: numpadKeys.map((key) => {
              if (key === "") {
                return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": "true" }, "empty");
              }
              const isDelete = key === "⌫";
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => isDelete ? handleNumpadDelete() : handleNumpadDigit(key),
                  disabled: isLoading,
                  className: `h-13 py-3 rounded-xl font-display font-bold text-xl transition-smooth active:scale-95
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
                      ${isDelete ? "bg-muted text-muted-foreground hover:bg-destructive/10 hover:text-destructive" : "bg-secondary text-foreground hover:bg-primary/10 hover:text-primary active:bg-primary/20"}
                    `,
                  style: !isDelete ? {
                    boxShadow: "0 1px 0 oklch(0.73 0.18 85.5 / 0.2), 0 2px 4px oklch(0 0 0 / 0.06)"
                  } : {},
                  "aria-label": isDelete ? "Delete digit" : `Digit ${key}`,
                  "data-ocid": isDelete ? "login.delete_button" : `login.digit_${key}_button`,
                  children: key
                },
                isDelete ? "delete" : `digit-${key}`
              );
            }) }),
            isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex justify-center mt-4 fade-in",
                "data-ocid": "login.loading_state",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-6 h-6 rounded-full border-2 border-t-transparent animate-spin",
                    style: { borderColor: "oklch(0.45 0.15 152.5)" },
                    "aria-label": "Verifying PIN..."
                  }
                )
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-xs font-body mt-5 text-center", children: "Default PIN: 4411 • Change in Settings" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          15% { transform: translateX(-6px); }
          30% { transform: translateX(6px); }
          45% { transform: translateX(-4px); }
          60% { transform: translateX(4px); }
          75% { transform: translateX(-2px); }
          90% { transform: translateX(2px); }
        }
      ` })
  ] });
}
export {
  LoginPage
};
