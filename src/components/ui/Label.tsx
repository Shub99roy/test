export function Label({ children }: { children: string }) {
  return (
    <p className="eyebrow flex gap-3 items-center">
      <span className="w-7 h-px bg-clay" />
      {children}
    </p>
  );
}
