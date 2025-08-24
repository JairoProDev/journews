export function CredibilityMeter({ score = 0 }: { score?: number }) {
  const color = score >= 66 ? "var(--cred-high)" : score >= 33 ? "var(--cred-med)" : "var(--cred-low)";
  return (
    <div className="h-1.5 w-20 rounded-full bg-[var(--divider)] overflow-hidden" title={`Credibilidad ${score}`}>
      <div className="h-full" style={{ width: `${Math.max(0, Math.min(100, score))}%`, background: color }} />
    </div>
  );
}


