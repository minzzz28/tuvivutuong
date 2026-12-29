import type { Hanh, SaoHienThi } from "@tuvivutuong/shared";

export const MAU_HANH: Record<Hanh, string> = {
  Kim: "text-kim",
  Mộc: "text-moc",
  Thủy: "text-thuy",
  Hỏa: "text-hoa",
  Thổ: "text-tho",
};

const CHU_THE = { Miếu: "M", Vượng: "V", Đắc: "Đ", Bình: "B", Hãm: "H" } as const;

export function TenSao({ sao }: { sao: SaoHienThi }) {
  return (
    <span className={`block ${MAU_HANH[sao.hanh]} ${sao.dam ? "font-bold" : ""}`}>
      {sao.ten}
      {sao.the && ` (${CHU_THE[sao.the]})`}
      {sao.hoa && <span className="font-bold text-son"> Hóa {sao.hoa}</span>}
    </span>
  );
}
