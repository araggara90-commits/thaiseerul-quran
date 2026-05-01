// Islamic decorative icons as inline SVG components

export function MosqueSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 60"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main dome */}
      <ellipse cx="60" cy="30" rx="22" ry="18" />
      <rect x="38" y="28" width="44" height="22" rx="1" />
      {/* Small side domes */}
      <ellipse cx="24" cy="36" rx="12" ry="10" />
      <rect x="12" y="34" width="24" height="16" rx="1" />
      <ellipse cx="96" cy="36" rx="12" ry="10" />
      <rect x="84" y="34" width="24" height="16" rx="1" />
      {/* Minarets */}
      <rect x="5" y="18" width="6" height="32" rx="1" />
      <ellipse cx="8" cy="18" rx="4" ry="3" />
      <rect x="109" y="18" width="6" height="32" rx="1" />
      <ellipse cx="112" cy="18" rx="4" ry="3" />
      {/* Door */}
      <path d="M54 50 Q60 44 66 50 L66 50 L54 50" />
      {/* Ground */}
      <rect x="0" y="50" width="120" height="4" rx="1" opacity="0.4" />
    </svg>
  );
}

export function CrescentMoon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
    </svg>
  );
}

export function QuranBook({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
      <path d="M12 6c-1.5 1-2.5 2.5-2.5 4s1 3 2.5 4c1.5-1 2.5-2.5 2.5-4S13.5 7 12 6z" />
      <path d="M12 6v8M9.5 8.5h5M9.5 11.5h5" />
    </svg>
  );
}

export function StarAndCrescent({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 4a12 12 0 1 0 12 12A12 12 0 0 0 16 4zm0 2a10 10 0 0 1 3.54.64A7 7 0 0 0 10 16a7 7 0 0 0 9.54 6.36A10 10 0 1 1 16 6z" />
      <polygon points="24,9 24.6,11 26.6,11 25,12.2 25.6,14.2 24,13 22.4,14.2 23,12.2 21.4,11 23.4,11" />
    </svg>
  );
}

export function GeometricStar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon points="20,2 23,14 35,14 25,21 29,33 20,26 11,33 15,21 5,14 17,14" />
    </svg>
  );
}
