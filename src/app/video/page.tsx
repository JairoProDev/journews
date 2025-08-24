import { PiecesByFormat } from "../(feed)/PiecesByFormat";

export default function VideoFeed() {
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Video</h1>
      <PiecesByFormat type="video" />
    </div>
  );
}


