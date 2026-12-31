import type { Hanh, SaoHienThi } from "@tuvivutuong/shared";

export const MAU_HANH: Record<Hanh, string> = {
  Kim: "text-kim",
  Mộc: "text-moc",
  Thủy: "text-thuy",
  Hỏa: "text-hoa",
  Thổ: "text-tho",
};

const CHU_THE = { Miếu: "M", Vượng: "V", Đắc: "Đ", Bình: "B", Hãm: "H" } as const;

/** kemHoa: màn hình hẹp không hiện sao phụ trong ô cung, nên ghi hóa ngay dưới chính tinh. */
export function TenSao({ sao, kemHoa }: { sao: SaoHienThi; kemHoa?: boolean }) {
  return (
    <span className={`block ${MAU_HANH[sao.hanh]} ${sao.dam ? "font-bold" : ""}`}>
      {sao.duong !== undefined && (sao.duong ? "+" : "−")}{sao.ten}
      {sao.the && ` (${CHU_THE[sao.the]})`}
      {kemHoa && sao.hoa && <span className="block md:hidden">Hóa {sao.hoa}</span>}
    </span>
  );
}

/** Các sao của một cột trong ô cung. */
export function CotSao({ sao, cot, kemHoa }: { sao: SaoHienThi[]; cot: SaoHienThi["cot"]; kemHoa?: boolean }) {
  return sao.filter((s) => s.cot === cot).map((s) => <TenSao key={s.ten} sao={s} kemHoa={kemHoa} />);
}
