interface StatusPillProps {
  status: "live" | "trending" | "breaking" | "context" | "alert";
  children?: React.ReactNode;
  animate?: boolean;
}

const statusConfig = {
  live: {
    label: "EN VIVO",
    color: "text-[var(--accent-green)]",
    dotColor: "bg-[var(--accent-green)]",
    animate: true
  },
  trending: {
    label: "TENDENCIA", 
    color: "text-[var(--primary-600)]",
    dotColor: "bg-[var(--primary-600)]",
    animate: false
  },
  breaking: {
    label: "BREAKING",
    color: "text-[var(--danger)]",
    dotColor: "bg-[var(--danger)]",
    animate: true
  },
  context: {
    label: "CONTEXTO",
    color: "text-[var(--accent-teal)]", 
    dotColor: "bg-[var(--accent-teal)]",
    animate: false
  },
  alert: {
    label: "ALERTA",
    color: "text-[var(--warning)]",
    dotColor: "bg-[var(--warning)]",
    animate: false
  }
};

export function StatusPill({ status, children, animate }: StatusPillProps) {
  const config = statusConfig[status];
  const shouldAnimate = animate ?? config.animate;

  return (
    <div className="flex items-center gap-2 mb-2">
      <div className={`w-2 h-2 rounded-full ${config.dotColor} ${shouldAnimate ? 'animate-pulse' : ''}`}></div>
      <span className={`text-[11px] ${config.color} font-semibold uppercase tracking-wide`}>
        {children || config.label}
      </span>
    </div>
  );
}
