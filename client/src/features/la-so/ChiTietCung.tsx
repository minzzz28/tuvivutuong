import type { CungHienThi } from "@tuvivutuong/shared";
import { CotSao } from "./TenSao";

/** Khối bên phải lá số: đủ sao của cung đang chọn. */
export function ChiTietCung({ cung }: { cung: CungHienThi }) {
  const coChinhTinh = cung.sao.some((s) => s.cot === "giua");
  const themVe = [`Đại vận từ ${cung.daiVan} tuổi`, cung.truongSinh, cung.tuan && "Có Tuần", cung.triet && "Có Triệt"].filter(Boolean);

  return (
    <aside aria-live="polite" className="khoi grid gap-4 p-6 min-[1260px]:max-[1440px]:px-4 min-[1260px]:sticky min-[1260px]:top-5">
      <div>
        <h2 className="tua text-[29px] text-vang-sang">Cung {cung.ten}</h2>
        <p className="text-cat">Tại {cung.chi}{cung.laThan && ", Thân cư ở đây"}</p>
      </div>
      <div className="text-lg font-semibold">{coChinhTinh ? <CotSao sao={cung.sao} cot="giua" /> : "Không có chính tinh"}</div>
      <div className="grid grid-cols-2 gap-x-2 text-[15px] leading-7">
        <div><CotSao sao={cung.sao} cot="trai" /></div>
        <div><CotSao sao={cung.sao} cot="phai" /></div>
      </div>
      <p className="border-t border-ke pt-4 text-[15px] text-cat">{themVe.join(". ")}.</p>
    </aside>
  );
}
