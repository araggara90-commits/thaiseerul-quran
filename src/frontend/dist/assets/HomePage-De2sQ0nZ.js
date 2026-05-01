import { r as reactExports, j as jsxRuntimeExports, a as useNavigate } from "./index-B2WALqV8.js";
import { C as Check, a as Copy, S as Share2, D as Download, h as html2canvas, b as Dialog, c as DialogContent, d as DialogHeader, e as DialogTitle, B as Button, I as Image, P as PaymentReminderCard } from "./dialog-8K8b8KhB.js";
import { u as ue, a as useStudents, L as Layout } from "./useStudents-BMy0DE64.js";
import { I as IslamicBorder, M as MosqueSilhouette, G as GeometricStar, C as CrescentMoon, Q as QuranBook } from "./IslamicIcons-8clxouwJ.js";
import { B as Badge } from "./badge-C0jSHfEG.js";
import { u as useFinance } from "./useFinance-DEYi2Tbp.js";
import { B as Bell } from "./bell-DbZZAzRv.js";
const CORNER_POSITIONS = [
  { key: "tl", top: 8, left: 8, big: true },
  { key: "tr", top: 8, right: 8, big: true },
  { key: "bl", bottom: 10, left: 10, big: false },
  { key: "br", bottom: 10, right: 10, big: false }
];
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
  "k10"
];
function IslamicStar({ size = 16, color = "#d4af37" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: color,
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" })
    }
  );
}
function ViberIcon({ size = 15 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11.4 0C5.5 0 1 4.3 1 9.6c0 2.8 1.2 5.3 3.2 7.1v3.8l3.5-1.9c1.1.3 2.4.5 3.7.5 5.9 0 10.4-4.3 10.4-9.6S17.3 0 11.4 0zm1 12.9l-2.5-2.7-4.9 2.7 5.4-5.7 2.5 2.7 4.9-2.7-5.4 5.7z" })
    }
  );
}
const ACCOUNT_NAME = "Saudhulla khatim";
const ACCOUNT_NUMBER = "7703244990001";
function AccountInfoCard() {
  const cardRef = reactExports.useRef(null);
  const [downloading, setDownloading] = reactExports.useState(false);
  const [sharing, setSharing] = reactExports.useState(false);
  const [copiedName, setCopiedName] = reactExports.useState(false);
  const [copiedNumber, setCopiedNumber] = reactExports.useState(false);
  const captureCard = async () => {
    if (!cardRef.current) return null;
    const canvas = await html2canvas(cardRef.current, {
      useCORS: true,
      scale: 2,
      logging: false,
      backgroundColor: "#ffffff"
    });
    return new Promise(
      (resolve) => canvas.toBlob((b) => resolve(b), "image/png")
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
    var _a;
    setSharing(true);
    try {
      const blob = await captureCard();
      if (!blob) return;
      const file = new File([blob], "account-info.png", { type: "image/png" });
      if ((_a = navigator.canShare) == null ? void 0 : _a.call(navigator, { files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Thaiseerul Quran — Account Details",
          text: "Payment account details for Thaiseerul Quran class."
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
    const text = `Thaiseerul Quran — Account Details

Account Name: ${ACCOUNT_NAME}
Account Number: ${ACCOUNT_NUMBER}`;
    window.open(`viber://send?text=${encodeURIComponent(text)}`, "_blank");
  };
  const handleCopyName = async () => {
    try {
      await navigator.clipboard.writeText(ACCOUNT_NAME);
      setCopiedName(true);
      ue.success("Account name copied!");
      setTimeout(() => setCopiedName(false), 2500);
    } catch {
      ue.error("Could not copy");
    }
  };
  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(ACCOUNT_NUMBER);
      setCopiedNumber(true);
      ue.success("Account number copied!");
      setTimeout(() => setCopiedNumber(false), 2500);
    } catch {
      ue.error("Could not copy");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: cardRef,
        style: {
          width: 360,
          background: "#ffffff",
          borderRadius: 18,
          overflow: "hidden",
          fontFamily: "'Poppins', 'Segoe UI', sans-serif",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          border: "1px solid rgba(212,175,55,0.25)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                height: 3,
                background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                background: "linear-gradient(160deg, #0f3d25 0%, #1a5c38 50%, #2d7d52 100%)",
                padding: "22px 24px 18px",
                textAlign: "center",
                position: "relative"
              },
              children: [
                CORNER_POSITIONS.map(({ key, big, ...pos }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      position: "absolute",
                      ...pos,
                      opacity: big ? 0.5 : 0.25
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicStar, { size: big ? 18 : 12 })
                  },
                  key
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontSize: 22,
                      color: "#d4af37",
                      margin: "0 0 4px",
                      lineHeight: 1.7,
                      direction: "rtl",
                      letterSpacing: 1.5,
                      fontWeight: 700,
                      fontFamily: "'Cairo', serif"
                    },
                    children: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      height: 1,
                      background: "linear-gradient(90deg, transparent, #d4af37, transparent)",
                      margin: "8px 24px",
                      opacity: 0.8
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontSize: 13,
                      color: "#ffffff",
                      margin: 0,
                      letterSpacing: 2.5,
                      fontWeight: 800,
                      textTransform: "uppercase"
                    },
                    children: "THAISEERUL QURAN"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontSize: 11,
                      color: "rgba(255,255,255,0.55)",
                      margin: "4px 0 0"
                    },
                    children: "Bank Account Details"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                height: 4,
                background: "linear-gradient(90deg, #1a5c38, #d4af37, #2d7d52)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "24px 28px 20px", background: "#fafaf8" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  gap: 8,
                  marginBottom: 20
                },
                children: ["st0", "st1", "st2", "st3", "st4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicStar, { size: 13 }, k))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  textAlign: "center",
                  marginBottom: 16,
                  padding: "14px 16px",
                  background: "rgba(26,92,56,0.06)",
                  borderRadius: 12,
                  border: "1px dashed rgba(26,92,56,0.22)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 10,
                        color: "#6b7280",
                        margin: "0 0 6px",
                        textTransform: "uppercase",
                        letterSpacing: 1.5,
                        fontWeight: 700
                      },
                      children: "Account Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 20,
                        color: "#1a5c38",
                        margin: 0,
                        fontWeight: 800,
                        letterSpacing: 0.5
                      },
                      children: ACCOUNT_NAME
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                style: {
                  textAlign: "center",
                  padding: "18px 16px",
                  background: "linear-gradient(135deg, #0f3d25, #1a5c38)",
                  borderRadius: 12
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 10,
                        color: "rgba(255,255,255,0.6)",
                        margin: "0 0 8px",
                        textTransform: "uppercase",
                        letterSpacing: 2,
                        fontWeight: 700
                      },
                      children: "Account Number"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      style: {
                        fontSize: 24,
                        color: "#d4af37",
                        margin: 0,
                        fontWeight: 900,
                        letterSpacing: 4,
                        fontFamily: "monospace"
                      },
                      children: ACCOUNT_NUMBER
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  display: "flex",
                  justifyContent: "center",
                  gap: 5,
                  marginTop: 18
                },
                children: DIAMOND_KEYS.map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      width: 5,
                      height: 5,
                      background: i === 5 ? "#d4af37" : "rgba(26,92,56,0.28)",
                      transform: "rotate(45deg)"
                    }
                  },
                  k
                ))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                height: 3,
                background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)",
                opacity: 0.75
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                background: "linear-gradient(135deg, #0f3d25, #1a5c38)",
                padding: "12px 24px",
                textAlign: "center"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  style: {
                    fontSize: 10,
                    color: "rgba(255,255,255,0.5)",
                    margin: 0,
                    letterSpacing: 0.5
                  },
                  children: "Ahlaam Abdulla · +960 7922347"
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                height: 3,
                background: "linear-gradient(90deg, #1a5c38, #d4af37, #1a5c38)"
              }
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 w-full max-w-[360px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleCopyName,
          className: "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-body font-semibold text-sm transition-smooth",
          style: {
            background: "transparent",
            border: "1.5px solid #d4af37",
            color: "#9a7a1a"
          },
          "data-ocid": "account_info_card.copy_name_button",
          children: [
            copiedName ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 14 }),
            copiedName ? "Copied!" : "Copy Name"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleCopyNumber,
          className: "flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-full font-body font-semibold text-sm transition-smooth",
          style: {
            background: "transparent",
            border: "1.5px solid #d4af37",
            color: "#9a7a1a"
          },
          "data-ocid": "account_info_card.copy_number_button",
          children: [
            copiedNumber ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 14 }),
            copiedNumber ? "Copied!" : "Copy Number"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-wrap justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleShare,
          disabled: sharing || downloading,
          className: "flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth disabled:opacity-60",
          style: { background: "linear-gradient(135deg, #1a5c38, #2d7d52)" },
          "data-ocid": "account_info_card.share_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 15 }),
            sharing ? "Sharing…" : "Share Image"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleViber,
          className: "flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-white text-sm transition-smooth",
          style: { background: "#7360f2" },
          "data-ocid": "account_info_card.viber_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ViberIcon, { size: 15 }),
            "Viber"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: handleDownload,
          disabled: downloading || sharing,
          className: "flex items-center gap-2 px-4 py-2.5 rounded-full font-body font-semibold text-sm transition-smooth disabled:opacity-60",
          style: {
            background: "transparent",
            border: "1.5px solid #1a5c38",
            color: "#1a5c38"
          },
          "data-ocid": "account_info_card.download_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15 }),
            downloading ? "Saving…" : "Download"
          ]
        }
      )
    ] })
  ] });
}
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
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card rounded-xl p-4 card-elevated fade-in",
      style: {
        borderTop: `3px solid ${color}`,
        animationDelay: `${index * 0.1}s`
      },
      "data-ocid": `stat_card.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body uppercase tracking-wide mb-1", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-2xl text-foreground", children: value }),
        sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5", children: sub })
      ]
    }
  );
}
function PaymentReminderSection({
  pendingStudents
}) {
  const [copied, setCopied] = reactExports.useState(false);
  const [reminderCardFor, setReminderCardFor] = reactExports.useState(null);
  const handleCopy = () => {
    navigator.clipboard.writeText(REMINDER_MESSAGE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };
  if (pendingStudents.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden fade-in",
        style: { animationDelay: "0.25s" },
        "data-ocid": "payment_reminder_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 px-4 py-3",
              style: {
                background: "linear-gradient(90deg, oklch(0.55 0.22 25 / 0.12), oklch(0.55 0.22 25 / 0.06))",
                borderLeft: "3px solid oklch(0.55 0.22 25)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Bell,
                  {
                    size: 16,
                    style: { color: "oklch(0.55 0.22 25)", flexShrink: 0 }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm flex-1", children: "Payment Reminder" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs font-body",
                    style: {
                      borderColor: "oklch(0.55 0.22 25 / 0.4)",
                      color: "oklch(0.55 0.22 25)"
                    },
                    children: [
                      pendingStudents.length,
                      " pending"
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-b-xl p-4 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Copy this message to send to students with overdue payments:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "rounded-lg p-4",
                style: {
                  background: "oklch(var(--muted) / 0.6)",
                  border: "1px solid oklch(0.73 0.18 85.5 / 0.2)"
                },
                "data-ocid": "reminder.message_box",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-display text-sm text-foreground whitespace-pre-line text-center",
                    style: { fontFamily: "'Cairo', serif", lineHeight: "2.2" },
                    children: REMINDER_MESSAGE
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                className: "w-full transition-smooth",
                onClick: handleCopy,
                "data-ocid": "reminder.copy_button",
                style: copied ? { background: "oklch(0.45 0.15 152.5)" } : {
                  background: "linear-gradient(135deg, oklch(0.38 0.15 152.5), oklch(0.45 0.15 152.5))"
                },
                children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16, className: "mr-2" }),
                  "Copied!"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 16, className: "mr-2" }),
                  "Copy Reminder Message"
                ] })
              }
            ),
            pendingStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-muted-foreground font-semibold uppercase tracking-wide", children: "Save reminder as image:" }),
              pendingStudents.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between gap-2 rounded-lg px-3 py-2",
                  style: { background: "oklch(0.55 0.22 25 / 0.05)" },
                  "data-ocid": `reminder.student_row.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body font-semibold text-foreground truncate", children: s.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setReminderCardFor(s),
                        className: "flex items-center gap-1.5 text-xs font-body font-semibold px-3 py-1.5 rounded-full border transition-smooth flex-shrink-0",
                        style: {
                          borderColor: "oklch(0.45 0.15 152.5 / 0.4)",
                          color: "oklch(0.45 0.15 152.5)"
                        },
                        "data-ocid": `reminder.save_image_button.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 12 }),
                          "Save as Image"
                        ]
                      }
                    )
                  ]
                },
                s.id
              ))
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!reminderCardFor,
        onOpenChange: (o) => !o && setReminderCardFor(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "mx-4 rounded-xl max-w-xs",
            "data-ocid": "reminder.card_modal.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 16, className: "text-primary" }),
                " Reminder Image"
              ] }) }),
              reminderCardFor && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentReminderCard, { studentName: reminderCardFor.name }) })
            ]
          }
        )
      }
    )
  ] });
}
function HomePage() {
  const { summary } = useFinance();
  const { students } = useStudents();
  const navigate = useNavigate();
  const [showAccountCard, setShowAccountCard] = reactExports.useState(false);
  const currentMonth = (/* @__PURE__ */ new Date()).toLocaleString("en-US", {
    month: "long",
    year: "numeric"
  });
  const pendingStudents = students.filter((s) => s.paymentStatus === "Pending");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-6 space-y-5 max-w-lg mx-auto w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, { variant: "full", className: "bg-card fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-bismillah text-xl mb-1",
            style: { color: "oklch(0.45 0.15 152.5)" },
            children: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "In the name of Allah, the Most Gracious, the Most Merciful" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl overflow-hidden relative fade-in",
          style: {
            background: "linear-gradient(135deg, oklch(0.38 0.15 152.5), oklch(0.45 0.15 152.5))",
            animationDelay: "0.1s"
          },
          "data-ocid": "welcome_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 bottom-0 opacity-10 pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MosqueSilhouette, { className: "w-40 h-20 text-white" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-5 relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-14 h-14 rounded-full overflow-hidden border-2 flex-shrink-0",
                  style: { borderColor: "oklch(0.73 0.18 85.5 / 0.6)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: "/assets/images/app-logo.png",
                      alt: "Thaiseerul Quran",
                      className: "w-full h-full object-cover"
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-white text-lg leading-tight", children: "Thaiseerul Quran" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm font-body mt-0.5", children: "Learn Quran · Live Quran · Love Quran" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs mt-1 font-body italic",
                    style: { color: "oklch(0.73 0.18 85.5)" },
                    children: "Knowledge is Light, Quran is Guidance"
                  }
                )
              ] })
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "finance_summary_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.73 0.18 85.5)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GeometricStar, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide", children: [
            currentMonth,
            " Summary"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Students",
              value: String((summary == null ? void 0 : summary.totalStudents) ?? students.length),
              sub: "enrolled",
              color: "oklch(0.45 0.15 152.5)",
              index: 0
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Expected (MVR)",
              value: `${(summary == null ? void 0 : summary.totalExpected) ?? 0}`,
              sub: "this month",
              color: "oklch(0.73 0.18 85.5)",
              index: 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Collected (MVR)",
              value: `${(summary == null ? void 0 : summary.totalPaid) ?? 0}`,
              sub: `${(summary == null ? void 0 : summary.paidStudents) ?? 0} paid`,
              color: "oklch(0.55 0.18 152.5)",
              index: 2
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Pending (MVR)",
              value: `${(summary == null ? void 0 : summary.totalPending) ?? 0}`,
              sub: `${(summary == null ? void 0 : summary.pendingStudents) ?? 0} pending`,
              color: "oklch(0.55 0.22 25)",
              index: 3
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentReminderSection, { pendingStudents }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "quick_actions_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, { variant: "section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm uppercase tracking-wide mb-3", children: "Quick Actions" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
          {
            label: "Manage Students",
            path: "/students",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "👥" })
          },
          {
            label: "Mark Attendance",
            path: "/attendance",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "📅" })
          },
          {
            label: "View Finance",
            path: "/finance",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "💰" })
          },
          {
            label: "Settings",
            path: "/settings",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", children: "⚙️" })
          }
        ].map(({ label, path, icon }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({
              to: path
            }),
            className: "bg-card rounded-xl p-4 card-elevated flex flex-col items-center gap-2 hover:bg-secondary transition-smooth active:scale-95 fade-in",
            style: { animationDelay: `${i * 0.08}s` },
            "data-ocid": `quick_action.item.${i + 1}`,
            children: [
              icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground text-center leading-tight", children: label })
            ]
          },
          path
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl p-4 gold-highlight fade-in",
          style: { animationDelay: "0.3s" },
          "data-ocid": "owner_info_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.73 0.18 85.5)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CrescentMoon, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm flex-1", children: "Teacher Info" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setShowAccountCard(true),
                  className: "flex items-center gap-1.5 text-xs font-body font-semibold px-3 py-1.5 rounded-full border transition-smooth",
                  style: {
                    borderColor: "oklch(0.73 0.18 85.5 / 0.5)",
                    color: "oklch(0.55 0.18 85.5)"
                  },
                  "data-ocid": "owner_info.share_account_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 12 }),
                    "Share Account"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 font-body text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Ahlaam Abdulla" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "+960 7922347" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-2", children: "Account: Saudhulla khatim · 7703244990001" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl bg-card p-4 text-center card-elevated fade-in",
          style: { animationDelay: "0.35s" },
          "data-ocid": "quran_verse_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.73 0.18 85.5)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(QuranBook, { className: "w-6 h-6 mx-auto mb-2" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-base text-foreground font-semibold",
                style: { fontFamily: "'Cairo', serif" },
                children: "﴿ عَلَّمَ الْقُرْآنَ ﴾"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-1", children: "He taught the Quran. — Surah Ar-Rahman 55:2" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground font-body pt-2", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ". Built with love using",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "text-primary hover:underline",
            children: "caffeine.ai"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: showAccountCard, onOpenChange: setShowAccountCard, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "mx-4 rounded-xl max-w-xs",
        "data-ocid": "account_info_modal.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 16, className: "text-primary" }),
            " Account Details"
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountInfoCard, {}) })
        ]
      }
    ) })
  ] });
}
export {
  HomePage
};
