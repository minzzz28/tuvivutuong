import type { CungHienThi } from "@tuvivutuong/shared";
import { CotSao, MAU_HANH } from "./TenSao";

interface Props {
  cung: CungHienThi;
  dangChon: boolean;
  onChon: () => void;
}

/** Một ô trên lá số. Màn hình hẹp chỉ hiện chính tinh, chạm vào ô để xem đủ sao. */
export function OCung({ cung, dangChon, onChon }: Props) {
  const ten = (
    <span className="ten-cung">
      {cung.ten}
      {cung.laThan && <span className="font-normal"> (Thân)</span>}
    </span>
  );
  return (
    <button
      type="button"
      onClick={onChon}
      aria-pressed={dangChon}
      className={`o-cung ${dangChon ? "bg-goc" : "bg-o"}`}
    >
      <span className="o-cung-tren">
        <span>
          <span className="max-md:hidden">{cung.can[0]}.</span>{cung.chi}
          <span className={`block max-md:hidden ${MAU_HANH[cung.hanh]}`}>{cung.duong ? "+" : "−"}{cung.hanh}</span>
        </span>
        <span className="max-md:hidden">{ten}</span>
        <span className="text-right">{cung.daiVan}</span>
      </span>
      <span className="md:hidden">{ten}</span>
      <span className="chinh-tinh"><CotSao sao={cung.sao} cot="giua" kemHoa /></span>
      <span className="phu-tinh">
        <span className="min-w-0"><CotSao sao={cung.sao} cot="trai" /></span>
        <span className="min-w-0"><CotSao sao={cung.sao} cot="phai" /></span>
      </span>
      <span className="o-cung-duoi">{cung.truongSinh}</span>
    </button>
  );
}
