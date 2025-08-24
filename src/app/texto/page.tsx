import { PiecesByFormat } from "../(feed)/PiecesByFormat";
import { AdBanner } from "@/components/AdBanner";

export default function TextoFeed() {
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Texto</h1>
      <PiecesByFormat type="note" />
      <AdBanner />
      <PiecesByFormat type="article" />
    </div>
  );
}


