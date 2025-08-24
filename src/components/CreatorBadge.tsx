export function CreatorBadge({ verified }: { verified: boolean }) {
  if (!verified) return null;
  return (
    <span className="inline-flex items-center gap-1 text-[12px] leading-[16px] px-2 py-0.5 rounded-full bg-[var(--primary-100)] text-[var(--primary-600)]">
      ✓ Verificado
    </span>
  );
}


