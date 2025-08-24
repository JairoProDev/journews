import { PiecesByFormat } from "../(feed)/PiecesByFormat";

export default function ImagenesFeed() {
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Imágenes</h1>
      <PiecesByFormat type="image" />
    </div>
  );
}


