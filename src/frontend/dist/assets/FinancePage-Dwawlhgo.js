import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-B2WALqV8.js";
import { I as IslamicBorder, G as GeometricStar } from "./IslamicIcons-8clxouwJ.js";
import { c as createLucideIcon, a as useStudents, L as Layout, U as Users, u as ue } from "./useStudents-BMy0DE64.js";
import { B as Button, a as Copy, I as Image, b as Dialog, c as DialogContent, d as DialogHeader, e as DialogTitle, P as PaymentReminderCard } from "./dialog-8K8b8KhB.js";
import { u as useFinance } from "./useFinance-DEYi2Tbp.js";
import { C as ChevronLeft, a as ChevronRight, b as CircleCheck } from "./circle-check-Bgh-jZUr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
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
  "December"
];
const REMINDER_TEXT = `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ

Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh,

This is a kind reminder that the Quran class fee of 250 MVR is pending. We kindly request you to make the payment at your earliest convenience to continue supporting the classes.

Account Name: Saudhulla khatim
Account Number: 7703244990001

If you have already made the payment, please disregard this message.

جَزَاكُمُ اللَّهُ خَيْرًا`;
function SummaryCard({
  label,
  amount,
  icon,
  accentColor,
  bgTint,
  delay,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-2xl p-5 card-elevated fade-in border-l-4",
      style: {
        animationDelay: delay,
        borderLeftColor: accentColor,
        background: bgTint ?? "oklch(var(--card))"
      },
      "data-ocid": ocid,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body uppercase tracking-widest text-muted-foreground font-semibold mb-2", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-bold text-3xl leading-none",
              style: { color: accentColor },
              children: amount.toLocaleString()
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-1", children: "MVR" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
            style: { background: `${accentColor}18` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: accentColor }, children: icon })
          }
        )
      ] })
    }
  );
}
function StudentRow({ student, index }) {
  const isPaid = student.paymentStatus === "Paid";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between bg-card rounded-xl px-4 py-3 border card-elevated",
      style: {
        borderColor: isPaid ? "oklch(0.45 0.15 152.5 / 0.25)" : "oklch(0.65 0.18 55 / 0.3)"
      },
      "data-ocid": `finance.student_row.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-display font-bold",
              style: isPaid ? {
                background: "oklch(0.45 0.15 152.5 / 0.12)",
                color: "oklch(0.45 0.15 152.5)"
              } : {
                background: "oklch(0.65 0.18 55 / 0.12)",
                color: "oklch(0.55 0.18 55)"
              },
              children: student.name.charAt(0)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-semibold text-foreground truncate", children: student.name }),
            student.houseName && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body truncate", children: student.houseName })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: "text-sm font-display font-bold",
              style: {
                color: isPaid ? "oklch(0.45 0.15 152.5)" : "oklch(0.55 0.18 55)"
              },
              children: [
                "MVR ",
                student.monthlyFee
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-xs font-body font-semibold px-2 py-0.5 rounded-full border",
              style: isPaid ? {
                color: "oklch(0.45 0.15 152.5)",
                borderColor: "oklch(0.45 0.15 152.5 / 0.35)",
                background: "oklch(0.45 0.15 152.5 / 0.08)"
              } : {
                color: "oklch(0.55 0.18 55)",
                borderColor: "oklch(0.65 0.18 55 / 0.4)",
                background: "oklch(0.65 0.18 55 / 0.1)"
              },
              children: isPaid ? "Paid" : "Pending"
            }
          )
        ] })
      ]
    }
  );
}
function FinancePage() {
  const now = /* @__PURE__ */ new Date();
  const [year, setYear] = reactExports.useState(now.getFullYear());
  const [monthIdx, setMonthIdx] = reactExports.useState(now.getMonth());
  const [reminderOpen, setReminderOpen] = reactExports.useState(false);
  const [reminderCardStudent, setReminderCardStudent] = reactExports.useState(null);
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
  const totalExpected = (summary == null ? void 0 : summary.totalExpected) ?? 0;
  const totalPaid = (summary == null ? void 0 : summary.totalPaid) ?? 0;
  const totalPending = (summary == null ? void 0 : summary.totalPending) ?? 0;
  const collectionRate = totalExpected > 0 ? Math.round(totalPaid / totalExpected * 100) : 0;
  const handleCopyReminder = () => {
    navigator.clipboard.writeText(REMINDER_TEXT).then(() => {
      ue.success("Reminder message copied!");
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Finance", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-8 space-y-5 max-w-lg mx-auto w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between bg-card rounded-xl px-4 py-3 card-elevated",
          "data-ocid": "finance.month_selector",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: prevMonth,
                className: "w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary",
                "aria-label": "Previous month",
                "data-ocid": "finance.prev_month_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-foreground", children: [
                MONTH_LABELS[monthIdx],
                " ",
                year
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: "Finance Report" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: nextMonth,
                className: "w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary",
                "aria-label": "Next month",
                "data-ocid": "finance.next_month_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, { variant: "top", className: "bg-card fade-in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 15, style: { color: "oklch(0.45 0.15 152.5)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-bold font-display",
                style: { color: "oklch(0.45 0.15 152.5)" },
                children: students.length
              }
            ),
            " ",
            "students enrolled"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.73 0.18 85.5)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GeometricStar, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-body text-muted-foreground", children: [
            "Fixed fee:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-semibold",
                style: { color: "oklch(0.73 0.18 85.5)" },
                children: "250 MVR"
              }
            )
          ] })
        ] })
      ] }) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "finance.loading_state", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-2xl w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "finance.summary_cards", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              label: "Total Expected Income",
              amount: totalExpected,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { size: 20 }),
              accentColor: "oklch(0.73 0.18 85.5)",
              delay: "0s",
              ocid: "finance.expected_card"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              label: "Total Paid",
              amount: totalPaid,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 20 }),
              accentColor: "oklch(0.45 0.15 152.5)",
              bgTint: "oklch(0.45 0.15 152.5 / 0.04)",
              delay: "0.08s",
              ocid: "finance.paid_card"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SummaryCard,
            {
              label: "Total Pending",
              amount: totalPending,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 20 }),
              accentColor: "oklch(0.6 0.18 55)",
              bgTint: "oklch(0.65 0.18 55 / 0.05)",
              delay: "0.16s",
              ocid: "finance.pending_card"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card rounded-xl p-4 card-elevated fade-in",
            style: { animationDelay: "0.24s" },
            "data-ocid": "finance.collection_rate",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    TrendingUp,
                    {
                      size: 15,
                      style: { color: "oklch(0.45 0.15 152.5)" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground", children: "Collection Rate" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-display font-bold text-lg",
                    style: {
                      color: collectionRate >= 80 ? "oklch(0.45 0.15 152.5)" : collectionRate >= 50 ? "oklch(0.6 0.18 55)" : "oklch(0.55 0.22 25)"
                    },
                    children: [
                      collectionRate,
                      "%"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-3 rounded-full overflow-hidden bg-secondary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full rounded-full transition-all duration-700 ease-out",
                  style: {
                    width: `${collectionRate}%`,
                    background: collectionRate >= 80 ? "linear-gradient(90deg, oklch(0.4 0.14 158), oklch(0.45 0.15 152.5))" : collectionRate >= 50 ? "linear-gradient(90deg, oklch(0.55 0.2 68), oklch(0.65 0.18 55))" : "linear-gradient(90deg, oklch(0.5 0.22 30), oklch(0.55 0.22 25))"
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-semibold",
                      style: { color: "oklch(0.45 0.15 152.5)" },
                      children: paidStudents.length
                    }
                  ),
                  " ",
                  "paid"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-semibold",
                      style: { color: "oklch(0.6 0.18 55)" },
                      children: pendingStudents.length
                    }
                  ),
                  " ",
                  "pending"
                ] })
              ] })
            ]
          }
        ),
        pendingStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl card-elevated fade-in overflow-hidden border",
            style: {
              animationDelay: "0.32s",
              borderColor: "oklch(0.65 0.18 55 / 0.35)",
              background: "oklch(0.65 0.18 55 / 0.04)"
            },
            "data-ocid": "finance.reminder_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "w-full flex items-center justify-between px-4 py-3 transition-smooth hover:opacity-80",
                  onClick: () => setReminderOpen((v) => !v),
                  "data-ocid": "finance.reminder_toggle",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CircleAlert,
                        {
                          size: 15,
                          style: { color: "oklch(0.6 0.18 55)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm font-display font-semibold",
                          style: { color: "oklch(0.5 0.18 55)" },
                          children: "Payment Reminder"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-xs font-body font-bold px-2 py-0.5 rounded-full border",
                        style: {
                          color: "oklch(0.55 0.18 55)",
                          borderColor: "oklch(0.65 0.18 55 / 0.4)",
                          background: "oklch(0.65 0.18 55 / 0.12)"
                        },
                        children: [
                          pendingStudents.length,
                          " due"
                        ]
                      }
                    )
                  ]
                }
              ),
              reminderOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "rounded-xl border p-4",
                    style: {
                      borderColor: "oklch(0.65 0.18 55 / 0.3)",
                      background: "oklch(var(--card))"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm leading-loose text-foreground whitespace-pre-line",
                        style: { fontFamily: "'Poppins', sans-serif" },
                        children: REMINDER_TEXT
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    className: "w-full gap-2",
                    style: {
                      borderColor: "oklch(0.65 0.18 55 / 0.5)",
                      color: "oklch(0.5 0.18 55)"
                    },
                    onClick: handleCopyReminder,
                    "data-ocid": "finance.copy_reminder_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 13 }),
                      "Copy Reminder Message"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-semibold uppercase tracking-wide text-muted-foreground", children: "Save reminder as image:" }),
                  pendingStudents.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 bg-card rounded-lg px-3 py-2 border",
                      style: { borderColor: "oklch(0.65 0.18 55 / 0.25)" },
                      "data-ocid": `finance.reminder_student.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Clock,
                          {
                            size: 12,
                            style: { color: "oklch(0.6 0.18 55)" },
                            className: "flex-shrink-0"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground font-medium flex-1", children: s.name }),
                        s.contact && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: s.contact }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            onClick: () => setReminderCardStudent(s),
                            className: "flex items-center gap-1 text-xs font-body font-semibold px-2.5 py-1 rounded-full border transition-smooth flex-shrink-0",
                            style: {
                              borderColor: "oklch(0.45 0.15 152.5 / 0.4)",
                              color: "oklch(0.45 0.15 152.5)"
                            },
                            "data-ocid": `finance.save_image_button.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 11 }),
                              "Image"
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
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "finance.student_breakdown", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-foreground text-sm mb-3 uppercase tracking-widest flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.73 0.18 85.5)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GeometricStar, { className: "w-3.5 h-3.5" }) }),
            "Payment Details"
          ] }),
          students.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center py-10 bg-card rounded-xl card-elevated",
              "data-ocid": "finance.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Users,
                  {
                    size: 36,
                    className: "mx-auto mb-3 text-muted-foreground"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground text-sm", children: "No students enrolled yet" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            paidStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-1 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    size: 13,
                    style: { color: "oklch(0.45 0.15 152.5)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-xs font-body font-semibold uppercase tracking-wide",
                    style: { color: "oklch(0.45 0.15 152.5)" },
                    children: [
                      "Paid — ",
                      paidStudents.length
                    ]
                  }
                )
              ] }),
              paidStudents.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(StudentRow, { student: s, index: i + 1 }, s.id))
            ] }),
            pendingStudents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-1 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Clock,
                  {
                    size: 13,
                    style: { color: "oklch(0.6 0.18 55)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "text-xs font-body font-semibold uppercase tracking-wide",
                    style: { color: "oklch(0.6 0.18 55)" },
                    children: [
                      "Pending — ",
                      pendingStudents.length
                    ]
                  }
                )
              ] }),
              pendingStudents.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                StudentRow,
                {
                  student: s,
                  index: paidStudents.length + i + 1
                },
                s.id
              ))
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!reminderCardStudent,
        onOpenChange: (o) => !o && setReminderCardStudent(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "mx-4 rounded-xl max-w-xs",
            "data-ocid": "finance.reminder_card_modal.dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "font-display text-base flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 16, className: "text-primary" }),
                " Reminder Image"
              ] }) }),
              reminderCardStudent && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-auto pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentReminderCard, { studentName: reminderCardStudent.name }) })
            ]
          }
        )
      }
    )
  ] });
}
export {
  FinancePage
};
