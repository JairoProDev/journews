interface MetricsDisplayProps {
  views: number;
  shares: number;
  comments: number;
  saves: number;
  reactions: number;
}

export function MetricsDisplay({ views, shares, comments, saves, reactions }: MetricsDisplayProps) {
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="flex items-center justify-between text-[12px] text-[var(--fg-muted)] px-4 py-2 border-t border-[var(--border)] bg-[var(--bg-base)]/50">
      <div className="flex items-center gap-4">
        <span>{formatNumber(views)} visualizaciones</span>
        <span>{formatNumber(reactions)} reacciones</span>
        <span>{formatNumber(comments)} comentarios</span>
      </div>
      <div className="flex items-center gap-4">
        <span>{formatNumber(shares)} compartidos</span>
        <span>{formatNumber(saves)} guardados</span>
      </div>
    </div>
  );
}
