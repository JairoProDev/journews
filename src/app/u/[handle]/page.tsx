import { db } from "@/lib/db";
import { PieceCard } from "@/components/PieceCard";

export default function ProfilePage({ params }: { params: { handle: string } }) {
  const profile = db.profiles.find((p) => p.handle === params.handle);
  const authored = profile ? db.pieces.filter((p) => p.creatorId === profile.id) : [];
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">@{params.handle}</h1>
      {!profile ? (
        <div className="text-[14px] leading-[20px] text-[var(--fg-muted)]">Este usuario aún no existe (crea una pieza desde Crear).</div>
      ) : (
        <div className="grid gap-4">
          {authored.map((p) => (
            <PieceCard key={p.id} piece={p} />
          ))}
        </div>
      )}
    </div>
  );
}


