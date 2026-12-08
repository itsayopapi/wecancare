export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[2px]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#bc634d]" />
      {children}
    </p>
  );
}
