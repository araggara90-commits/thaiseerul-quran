interface IslamicBorderProps {
  variant?: "top" | "full" | "card" | "section";
  className?: string;
  children?: React.ReactNode;
}

export function IslamicBorder({
  variant = "top",
  className = "",
  children,
}: IslamicBorderProps) {
  if (variant === "top") {
    return (
      <div className={`relative ${className}`}>
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.45 0.15 152.5), oklch(0.73 0.18 85.5), oklch(0.45 0.15 152.5))",
          }}
        />
        {children}
      </div>
    );
  }

  if (variant === "section") {
    return (
      <div className={`relative ${className}`}>
        <div className="flex items-center gap-2 mb-4">
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.45 0.15 152.5 / 0.4))",
            }}
          />
          <span className="text-primary opacity-50 text-sm" aria-hidden="true">
            ✦
          </span>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.45 0.15 152.5 / 0.4), transparent)",
            }}
          />
        </div>
        {children}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div
        className={`rounded-lg overflow-hidden card-islamic ${className}`}
        style={{ borderTop: "3px solid oklch(0.73 0.18 85.5)" }}
      >
        {children}
      </div>
    );
  }

  // full
  return (
    <div
      className={`relative rounded-lg border ${className}`}
      style={{
        borderColor: "oklch(0.45 0.15 152.5 / 0.25)",
        boxShadow: "0 0 0 1px oklch(0.73 0.18 85.5 / 0.15) inset",
      }}
    >
      {/* Corner ornaments using CSS triangles */}
      <div
        className="absolute top-1 left-1 w-3 h-3 opacity-30"
        style={{
          borderTop: "6px solid oklch(0.73 0.18 85.5)",
          borderRight: "6px solid transparent",
        }}
      />
      <div
        className="absolute top-1 right-1 w-3 h-3 opacity-30"
        style={{
          borderTop: "6px solid oklch(0.73 0.18 85.5)",
          borderLeft: "6px solid transparent",
        }}
      />
      <div
        className="absolute bottom-1 left-1 w-3 h-3 opacity-30"
        style={{
          borderBottom: "6px solid oklch(0.73 0.18 85.5)",
          borderRight: "6px solid transparent",
        }}
      />
      <div
        className="absolute bottom-1 right-1 w-3 h-3 opacity-30"
        style={{
          borderBottom: "6px solid oklch(0.73 0.18 85.5)",
          borderLeft: "6px solid transparent",
        }}
      />
      {children}
    </div>
  );
}
