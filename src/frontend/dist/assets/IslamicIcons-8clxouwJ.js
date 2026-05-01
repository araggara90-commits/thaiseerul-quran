import { j as jsxRuntimeExports } from "./index-B2WALqV8.js";
function IslamicBorder({
  variant = "top",
  className = "",
  children
}) {
  if (variant === "top") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative ${className}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-1 w-full",
          style: {
            background: "linear-gradient(90deg, oklch(0.45 0.15 152.5), oklch(0.73 0.18 85.5), oklch(0.45 0.15 152.5))"
          }
        }
      ),
      children
    ] });
  }
  if (variant === "section") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `relative ${className}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 h-px",
            style: {
              background: "linear-gradient(90deg, transparent, oklch(0.45 0.15 152.5 / 0.4))"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary opacity-50 text-sm", "aria-hidden": "true", children: "✦" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex-1 h-px",
            style: {
              background: "linear-gradient(90deg, oklch(0.45 0.15 152.5 / 0.4), transparent)"
            }
          }
        )
      ] }),
      children
    ] });
  }
  if (variant === "card") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `rounded-lg overflow-hidden card-islamic ${className}`,
        style: { borderTop: "3px solid oklch(0.73 0.18 85.5)" },
        children
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative rounded-lg border ${className}`,
      style: {
        borderColor: "oklch(0.45 0.15 152.5 / 0.25)",
        boxShadow: "0 0 0 1px oklch(0.73 0.18 85.5 / 0.15) inset"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-1 left-1 w-3 h-3 opacity-30",
            style: {
              borderTop: "6px solid oklch(0.73 0.18 85.5)",
              borderRight: "6px solid transparent"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-1 right-1 w-3 h-3 opacity-30",
            style: {
              borderTop: "6px solid oklch(0.73 0.18 85.5)",
              borderLeft: "6px solid transparent"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-1 left-1 w-3 h-3 opacity-30",
            style: {
              borderBottom: "6px solid oklch(0.73 0.18 85.5)",
              borderRight: "6px solid transparent"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-1 right-1 w-3 h-3 opacity-30",
            style: {
              borderBottom: "6px solid oklch(0.73 0.18 85.5)",
              borderLeft: "6px solid transparent"
            }
          }
        ),
        children
      ]
    }
  );
}
function MosqueSilhouette({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 120 60",
      fill: "currentColor",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "60", cy: "30", rx: "22", ry: "18" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "38", y: "28", width: "44", height: "22", rx: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "24", cy: "36", rx: "12", ry: "10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "12", y: "34", width: "24", height: "16", rx: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "96", cy: "36", rx: "12", ry: "10" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "84", y: "34", width: "24", height: "16", rx: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "5", y: "18", width: "6", height: "32", rx: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "8", cy: "18", rx: "4", ry: "3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "109", y: "18", width: "6", height: "32", rx: "1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ellipse", { cx: "112", cy: "18", rx: "4", ry: "3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M54 50 Q60 44 66 50 L66 50 L54 50" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "0", y: "50", width: "120", height: "4", rx: "1", opacity: "0.4" })
      ]
    }
  );
}
function CrescentMoon({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "currentColor",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" })
    }
  );
}
function QuranBook({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 6c-1.5 1-2.5 2.5-2.5 4s1 3 2.5 4c1.5-1 2.5-2.5 2.5-4S13.5 7 12 6z" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 6v8M9.5 8.5h5M9.5 11.5h5" })
      ]
    }
  );
}
function GeometricStar({ className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "svg",
    {
      viewBox: "0 0 40 40",
      fill: "currentColor",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-hidden": "true",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "20,2 23,14 35,14 25,21 29,33 20,26 11,33 15,21 5,14 17,14" })
    }
  );
}
export {
  CrescentMoon as C,
  GeometricStar as G,
  IslamicBorder as I,
  MosqueSilhouette as M,
  QuranBook as Q
};
