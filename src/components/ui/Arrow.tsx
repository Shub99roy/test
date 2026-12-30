export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      className={className}
    >
      <path d="M2 12H22M14 4L22 12L14 20" />
    </svg>
  );
}
