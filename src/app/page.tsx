import { PiecesByFormat } from "./(feed)/PiecesByFormat";

export default function Home() {
  return (
    <div className="grid gap-4">
      <h1 className="text-[24px] leading-[32px] font-semibold">Feed · Todos</h1>
      <PiecesByFormat type="all" />
    </div>
  );
}
