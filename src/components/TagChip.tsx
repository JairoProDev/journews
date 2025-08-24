import Link from "next/link";

interface TagChipProps {
  tag: string;
  variant?: "solid" | "ghost";
  type?: "topic" | "tag";
  href?: string;
}

export function TagChip({ tag, variant = "ghost", type = "tag", href }: TagChipProps) {
  const baseClasses = "inline-flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-medium transition-colors";
  
  const variantClasses = {
    solid: "bg-[var(--primary-100)] text-[var(--primary-600)] hover:bg-[var(--primary-600)] hover:text-white",
    ghost: "bg-[var(--bg-base)] text-[var(--fg-2)] border border-[var(--border)] hover:bg-[var(--bg-elev)] hover:text-[var(--fg)]"
  };

  const dotColor = variant === "solid" ? "bg-[var(--primary-600)]" : "bg-[var(--accent-blue)]";
  const finalHref = href || (type === "topic" ? `/t/${encodeURIComponent(tag.toLowerCase())}` : `/tag/${encodeURIComponent(tag.toLowerCase())}`);

  const content = (
    <>
      <span className={`inline-block w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      <span>{tag}</span>
    </>
  );

  return (
    <Link href={finalHref} className={`${baseClasses} ${variantClasses[variant]}`}>
      {content}
    </Link>
  );
}
