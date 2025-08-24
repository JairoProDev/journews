import type { AdCampaign } from "@/lib/db";

export function AdCardSponsored({ ad }: { ad: AdCampaign }) {
  return (
    <article className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg-elev)] shadow-[var(--elev-2)] overflow-hidden">
      <div className="px-4 pt-3">
        <span className="text-[11px] leading-[16px] text-[var(--fg-muted)] uppercase tracking-wide">Patrocinado</span>
      </div>
      <img src={ad.assetUrl} alt={ad.title} className="w-full aspect-[1.91] object-cover" />
      <div className="p-4 grid gap-3">
        <h3 className="text-[18px] leading-[26px] font-semibold">{ad.title}</h3>
        <div className="flex items-center gap-2">
          <a
            href={ad.ctaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center rounded-[var(--radius-md)] px-4 text-white bg-[var(--primary-600)] hover:bg-[var(--primary-500)]"
          >
            {ad.ctaLabel}
          </a>
          <a href={ad.ctaUrl} target="_blank" rel="noreferrer" className="text-[14px] leading-[20px] text-[var(--fg-2)] hover:underline">
            Conoce más
          </a>
        </div>
      </div>
    </article>
  );
}


