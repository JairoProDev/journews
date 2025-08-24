import type { AdCampaign } from "@/lib/db";

export function AdCardSponsored({ ad }: { ad: AdCampaign }) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elev)] shadow-[var(--elev-1)] overflow-hidden">
      <div className="px-4 pt-3">
        <span className="text-[12px] leading-[16px] text-[var(--fg-muted)]">Patrocinado</span>
      </div>
      <img src={ad.assetUrl} alt={ad.title} className="w-full aspect-[1.78] object-cover" />
      <div className="p-4 grid gap-2">
        <h3 className="text-[16px] leading-[24px] font-medium">{ad.title}</h3>
        <a
          href={ad.ctaUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center justify-center rounded-[var(--radius-md)] px-4 text-white bg-[var(--primary-600)] hover:bg-[var(--primary-500)]"
        >
          {ad.ctaLabel}
        </a>
      </div>
    </article>
  );
}


