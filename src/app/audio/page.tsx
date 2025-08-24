import { PiecesByFormat } from "../(feed)/PiecesByFormat";

export default function AudioFeed() {
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Audio</h1>
      <PiecesByFormat type="audio" />
    </div>
  );
}


