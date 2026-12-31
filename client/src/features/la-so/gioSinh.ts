export const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

/**
 * Giờ địa chi (0 = Tý) của giờ đồng hồ lúc sinh, sau khi đổi về GMT+7.
 * Chỉ để báo ngay trên form. Lá số vẫn do server tính, theo cùng cách đổi giờ.
 */
export function gioDiaChi(gio: number, phut: number, muiGio: number) {
  const p = (gio * 60 + phut - (muiGio - 7) * 60 + 1440) % 1440;
  return Math.floor((p + 60) / 120) % 12;
}

/** Ví dụ: Giờ Tỵ, từ 9h đến 11h. */
export function cauGio(chi: number, muiGio: number) {
  return `Giờ ${CHI[chi]}, từ ${(chi * 2 + 23) % 24}h đến ${(chi * 2 + 1) % 24}h${muiGio > 7 ? " giờ Việt Nam" : ""}`;
}
