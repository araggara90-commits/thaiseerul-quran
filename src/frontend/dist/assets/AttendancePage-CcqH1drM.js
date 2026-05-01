import { b as useQueryClient, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-B2WALqV8.js";
import { I as IslamicBorder } from "./IslamicIcons-8clxouwJ.js";
import { c as createLucideIcon, b as useQuery, d as useMutation, a as useStudents, L as Layout, X, u as ue } from "./useStudents-BMy0DE64.js";
import { B as Badge } from "./badge-C0jSHfEG.js";
import { C as ChevronLeft, a as ChevronRight, b as CircleCheck } from "./circle-check-Bgh-jZUr.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode);
const STORAGE_KEY = "thaiseerul_attendance";
function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return [];
}
function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}
function generateId() {
  return `a${Date.now()}`;
}
function useAttendance(month) {
  const qc = useQueryClient();
  const query = useQuery({
    queryKey: ["attendance", month],
    queryFn: () => {
      const all = loadRecords();
      return month ? all.filter((r) => r.month === month) : all;
    },
    staleTime: 0
  });
  const addRecord = useMutation({
    mutationFn: async (data) => {
      const records = loadRecords();
      const newRecord = { ...data, id: generateId() };
      const exists = records.findIndex(
        (r) => r.studentId === data.studentId && r.date === data.date
      );
      if (exists !== -1) {
        records[exists] = { ...records[exists], ...data };
      } else {
        records.push(newRecord);
      }
      saveRecords(records);
      return newRecord;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] })
  });
  const updateRecord = useMutation({
    mutationFn: async (data) => {
      const records = loadRecords();
      const idx = records.findIndex((r) => r.id === data.id);
      if (idx !== -1) records[idx] = data;
      saveRecords(records);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] })
  });
  const deleteRecord = useMutation({
    mutationFn: async (id) => {
      const records = loadRecords().filter((r) => r.id !== id);
      saveRecords(records);
      return id;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["attendance"] })
  });
  return {
    records: query.data ?? [],
    isLoading: query.isLoading,
    addRecord,
    updateRecord,
    deleteRecord
  };
}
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
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const SKELETON_KEYS = Array.from({ length: 35 }, (_, i) => `skel-${i}`);
const EMPTY_CELL_KEYS = ["e0", "e1", "e2", "e3", "e4", "e5", "e6"];
function DayDetailPanel({
  date,
  day,
  monthLabel,
  students,
  records,
  onClose,
  onToggle
}) {
  const panelRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    var _a;
    const prev = document.activeElement;
    (_a = panelRef.current) == null ? void 0 : _a.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev == null ? void 0 : prev.focus();
    };
  }, [onClose]);
  const getRecord = (sid) => records.find((r) => r.studentId === sid && r.date === date);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-end justify-center",
      "data-ocid": "attendance.dialog",
      "aria-modal": "true",
      "aria-label": `Attendance for day ${day}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute inset-0 bg-foreground/30 backdrop-blur-sm",
            onClick: onClose,
            "aria-label": "Close",
            tabIndex: -1
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: panelRef,
            tabIndex: -1,
            className: "relative w-full max-w-lg bg-card rounded-t-2xl shadow-2xl slide-up outline-none max-h-[85dvh] flex flex-col",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-3 pb-1 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-border" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "islamic-header-gradient px-4 py-3 flex items-center justify-between flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-primary-foreground text-base", children: [
                    monthLabel,
                    " ",
                    day
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70 font-body", children: date })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onClose,
                    className: "w-8 h-8 rounded-full flex items-center justify-center bg-white/20 text-white hover:bg-white/30 transition-smooth",
                    "aria-label": "Close panel",
                    "data-ocid": "attendance.close_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto px-4 py-3 space-y-2", children: students.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "text-center py-8",
                  "data-ocid": "attendance.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-2", children: "📚" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: "No students enrolled" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-1", children: "Add students first" })
                  ]
                }
              ) : students.map((student, si) => {
                const record = getRecord(student.id);
                const isPresent = (record == null ? void 0 : record.status) === "Present";
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-3 bg-background rounded-xl px-3 py-2.5 card-elevated",
                    "data-ocid": `attendance.day_item.${si + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => onToggle(student, date, record == null ? void 0 : record.status),
                          className: `w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-smooth ${isPresent ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"}`,
                          "aria-label": `Toggle attendance for ${student.name}`,
                          "aria-pressed": isPresent,
                          "data-ocid": `attendance.checkbox.${si + 1}`,
                          children: isPresent ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 20 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { size: 20 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body font-semibold text-sm text-foreground truncate", children: student.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body truncate", children: student.houseName })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: `text-[10px] flex-shrink-0 px-2 py-0 h-5 font-body ${student.paymentStatus === "Paid" ? "border-primary/40 text-primary" : "border-destructive/40 text-destructive"}`,
                          "data-ocid": `attendance.payment_badge.${si + 1}`,
                          children: student.paymentStatus === "Paid" ? "✓ Paid" : "⏳ Pending"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `text-xs font-body font-bold flex-shrink-0 w-14 text-right ${isPresent ? "text-primary" : (record == null ? void 0 : record.status) === "Absent" ? "text-destructive" : "text-muted-foreground"}`,
                          children: (record == null ? void 0 : record.status) ?? "—"
                        }
                      )
                    ]
                  },
                  student.id
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 border-t border-border px-4 py-3 flex gap-4 bg-muted/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-primary text-base", children: records.filter((r) => r.date === date && r.status === "Present").length }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: "Present" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-destructive text-base", children: records.filter((r) => r.date === date && r.status === "Absent").length }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: "Absent" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px bg-border" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-base", children: students.length }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: "Total" })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function AttendancePage() {
  const now = /* @__PURE__ */ new Date();
  const [year, setYear] = reactExports.useState(now.getFullYear());
  const [monthIdx, setMonthIdx] = reactExports.useState(now.getMonth());
  const [selectedDay, setSelectedDay] = reactExports.useState(null);
  const month = `${year}-${String(monthIdx + 1).padStart(2, "0")}`;
  const { students, isLoading: studentsLoading } = useStudents();
  const { records, isLoading: attLoading, addRecord } = useAttendance(month);
  const isLoading = studentsLoading || attLoading;
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, monthIdx, 1).getDay();
  const today = now.toISOString().slice(0, 10);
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
  const daysWithData = new Set(records.map((r) => Number(r.date.slice(8, 10))));
  const handleToggle = async (student, date, currentStatus) => {
    const nextStatus = currentStatus === "Present" ? "Absent" : "Present";
    await addRecord.mutateAsync({
      studentId: student.id,
      studentName: student.name,
      date,
      month,
      status: nextStatus,
      paymentStatus: student.paymentStatus
    });
    ue.success(`${student.name.split(" ")[0]}: ${nextStatus}`, {
      duration: 1500
    });
  };
  const studentSummary = students.map((s) => ({
    student: s,
    presentDays: records.filter(
      (r) => r.studentId === s.id && r.status === "Present"
    ).length,
    absentDays: records.filter(
      (r) => r.studentId === s.id && r.status === "Absent"
    ).length
  }));
  const selectedDate = selectedDay ? `${month}-${String(selectedDay).padStart(2, "0")}` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Attendance", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-8 space-y-4 max-w-lg mx-auto w-full fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IslamicBorder, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between px-2 py-1",
          "data-ocid": "attendance.month_selector",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: prevMonth,
                className: "w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary",
                "aria-label": "Previous month",
                "data-ocid": "attendance.prev_month_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 20 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg leading-tight", children: MONTH_LABELS[monthIdx] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: year })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: nextMonth,
                className: "w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-smooth text-muted-foreground hover:text-primary",
                "aria-label": "Next month",
                "data-ocid": "attendance.next_month_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 20 })
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl card-elevated overflow-hidden",
          "data-ocid": "attendance.calendar",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 border-b border-border", children: DAY_LABELS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-center py-2 text-[11px] font-body font-semibold text-muted-foreground",
                children: d
              },
              d
            )) }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "p-3 grid grid-cols-7 gap-1",
                "data-ocid": "attendance.loading_state",
                children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }, k))
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-px p-2", children: [
              EMPTY_CELL_KEYS.slice(0, firstDayOfWeek).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10" }, k)),
              Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                (day) => {
                  const dateStr = `${month}-${String(day).padStart(2, "0")}`;
                  const isToday = dateStr === today;
                  const hasData = daysWithData.has(day);
                  const presentCount = records.filter(
                    (r) => r.date === dateStr && r.status === "Present"
                  ).length;
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedDay(day),
                      className: `relative h-10 w-full rounded-lg flex flex-col items-center justify-center transition-smooth hover:bg-primary/10 active:scale-95 ${isToday ? "bg-primary text-primary-foreground font-bold" : "hover:bg-secondary text-foreground"}`,
                      "aria-label": `Day ${day}${hasData ? ", has attendance data" : ""}`,
                      "data-ocid": `attendance.day.${day}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `text-xs font-body font-semibold leading-none ${isToday ? "text-primary-foreground" : ""}`,
                            children: day
                          }
                        ),
                        hasData && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mt-0.5 flex items-center gap-0.5", children: presentCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary block" }) })
                      ]
                    },
                    day
                  );
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs font-body text-muted-foreground px-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary block" }),
          "Has attendance"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 rounded bg-primary flex items-center justify-center text-[8px] text-white font-bold", children: now.getDate() }),
          "Today"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-[11px]", children: "Tap a day to mark" })
      ] }),
      !isLoading && students.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "attendance.summary_section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-foreground text-sm px-1", children: [
          "Monthly Summary — ",
          MONTH_LABELS[monthIdx]
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl card-elevated overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_auto] gap-2 px-3 py-2 border-b border-border bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-body font-semibold text-muted-foreground", children: "Student" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-body font-semibold text-primary w-14 text-center", children: "Present" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-body font-semibold text-destructive w-14 text-center", children: "Absent" })
          ] }),
          studentSummary.map(
            ({ student, presentDays, absentDays }, si) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "grid grid-cols-[1fr_auto_auto] gap-2 items-center px-3 py-2.5 border-b border-border last:border-0",
                "data-ocid": `attendance.summary_item.${si + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body font-semibold text-foreground truncate", children: student.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: `text-[9px] px-1.5 py-0 h-4 mt-0.5 font-body ${student.paymentStatus === "Paid" ? "border-primary/40 text-primary" : "border-destructive/40 text-destructive"}`,
                        children: student.paymentStatus
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-14 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-primary", children: presentDays }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: "days" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-14 text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-destructive", children: absentDays }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-body", children: "days" })
                  ] })
                ]
              },
              student.id
            )
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-[1fr_auto_auto] gap-2 items-center px-3 py-2.5 bg-muted/40 border-t-2 border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-body font-semibold text-muted-foreground", children: [
              "Total (",
              students.length,
              " students)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-primary", children: records.filter((r) => r.status === "Present").length }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-sm text-destructive", children: records.filter((r) => r.status === "Absent").length }) })
          ] })
        ] })
      ] }),
      !isLoading && students.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-12", "data-ocid": "attendance.empty_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-5xl mb-3", children: "📅" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No students enrolled" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body mt-1", children: "Add students to start tracking attendance" })
      ] })
    ] }),
    selectedDay !== null && selectedDate !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DayDetailPanel,
      {
        date: selectedDate,
        day: selectedDay,
        month,
        monthLabel: MONTH_LABELS[monthIdx],
        students,
        records,
        onClose: () => setSelectedDay(null),
        onToggle: handleToggle
      }
    )
  ] });
}
export {
  AttendancePage
};
