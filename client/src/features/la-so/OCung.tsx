import type { CungHienThi } from "@tuvivutuong/shared";
import { TenSao } from "./TenSao";

/** Một ô trên lá số. Màn hình hẹp chỉ hiện chính tinh, chạm vào ô để xem đủ sao. */
export function OCung({ cung, dangChon, onChon }: { cung: CungHienThi; dangChon: boolean; onChon: () => void }) {
  const cot = (ten: "giua" | "trai" | "phai") => cung.sao.filter((s) => s.cot === ten);
  const khong = [cung.tuan && "Tuần", cung.triet && "Triệt"].filter(Boolean).join(", ");
  return (
    <button
      type="button"
      onClick={onChon}
      aria-pressed={dangChon}
      className={`flex h-full min-h-28 w-full min-w-0 cursor-pointer flex-col p-1 text-left text-xs leading-snug sm:p-2 lg:text-[13px] ${dangChon ? "bg-[#fff3cf] ring-2 ring-inset ring-vien" : "bg-giay hover:bg-[#e8e0d2]"}`}
    >
      <span className="flex justify-between text-mo">
        <span><span className="hidden sm:inline">{cung.can} </span>{cung.chi}</span>
        <span>{cung.daiVan}</span>
      </span>
      <span className="text-center font-bold uppercase">
        {cung.ten}
        {cung.laThan && <span className="block text-son sm:inline"> (Thân)</span>}
      </span>
      <span className="text-center font-bold">{cot("giua").map((s) => <TenSao key={s.ten} sao={s} />)}</span>
      <span className="mt-1 hidden grid-cols-2 gap-x-1 md:grid">
        <span className="min-w-0">{cot("trai").map((s) => <TenSao key={s.ten} sao={s} />)}</span>
        <span className="min-w-0">{cot("phai").map((s) => <TenSao key={s.ten} sao={s} />)}</span>
      </span>
      <span className="mt-auto flex flex-wrap justify-between gap-x-1 pt-1">
        <span className="hidden md:inline">{cung.truongSinh}</span>
        {khong && <span className="bg-black px-1 text-white">{khong}</span>}
      </span>
    </button>
  );
}
