import { PiecesByFormat } from "../(feed)/PiecesByFormat";

export default function TextoFeed() {
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Texto</h1>
      <PiecesByFormat type="note" />
      <PiecesByFormat type="article" />
    </div>
  );
}


