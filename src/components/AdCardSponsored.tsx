import type { AdCampaign } from "@/lib/db";

export function AdCardSponsored({ ad }: { ad: AdCampaign }) {
  return (
    <article className="rounded-2xl border-2 border-dashed border-[var(--primary-100)] bg-gradient-to-br from-[var(--bg-elev)] to-[var(--primary-100)]/20 shadow-[var(--elev-2)] overflow-hidden">
      <div className="px-6 pt-4">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--primary-600)] text-white text-[11px] leading-[16px] uppercase tracking-wide font-bold">
          ✨ Patrocinado
        </div>
      </div>
      <img src={ad.assetUrl} alt={ad.title} className="w-full aspect-[1.91] object-cover mt-3" />
      <div className="p-6 grid gap-4">
        <h3 className="text-[20px] leading-[28px] font-bold font-serif text-[var(--fg)]">{ad.title}</h3>
        <div className="flex items-center gap-3">
          <a
            href={ad.ctaUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full px-6 text-white bg-[var(--primary-600)] hover:bg-[var(--primary-500)] font-semibold text-[15px] transition-all hover:scale-105"
          >
            {ad.ctaLabel} →
          </a>
          <a href={ad.ctaUrl} target="_blank" rel="noreferrer" className="text-[14px] leading-[20px] text-[var(--primary-600)] hover:text-[var(--primary-500)] font-medium transition-colors">
            Más información
          </a>
        </div>
      </div>
    </article>
  );
}


