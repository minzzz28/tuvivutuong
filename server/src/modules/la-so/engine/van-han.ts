// Vận hạn theo "Hi Di khảo luận" tr.65-71. Tuổi là tuổi ta: năm sinh tính 1 tuổi.
import { CHI, mod, type LaSo } from './an-sao.ts';

export const tuoiTa = (l: LaSo, nam: number) => nam - l.dauVao.am.nam + 1;
const chieu = (l: LaSo) => (l.thuan ? 1 : -1);

/** Cung đại vận ở một tuổi. Trước tuổi vào cục thì chưa có đại vận, trả về null. */
export function daiVan(l: LaSo, tuoi: number): { cung: number; tu: number; den: number } | null {
  if (tuoi < l.cuc.so) return null;
  const i = Math.floor((tuoi - l.cuc.so) / 10), tu = l.cuc.so + 10 * i;
  return { cung: mod(l.menh + chieu(l) * i), tu, den: tu + 9 };
}

/** Cung lưu đại vận từng năm trong đại vận (tr.66-67): gốc, cung đối, lùi một, về cung đối, rồi tiến đều. */
export function luuDaiVan(l: LaSo, tuoi: number): number | null {
  const v = daiVan(l, tuoi); if (!v) return null;
  const n = tuoi - v.tu, s = chieu(l), doi = v.cung + 6;
  return mod(n === 0 ? v.cung : n === 2 ? doi - s : n < 4 ? doi : doi + s * (n - 3));
}

/** Cung tiểu vận của một năm âm (tr.67-69). */
export function tieuVan(l: LaSo, nam: number): number {
  const khoi = [10, 7, 4, 1][l.chi % 4]; // Thân Tý Thìn: Tuất; Tỵ Dậu Sửu: Mùi; Dần Ngọ Tuất: Thìn; Hợi Mão Mùi: Sửu
  const s = l.phai.tieuVan === 'amDuong' ? chieu(l) : l.dauVao.gioiTinh === 'nam' ? 1 : -1;
  return mod(khoi + s * mod(nam - 4 - l.chi));
}

/** Cung xem hạn khi còn nhỏ, từ 1 tới 12 tuổi ta ("Tử vi hàm số" tr.38). Từ 13 tuổi trở đi xem như người lớn, trả về null. */
export function cungTreEm(l: LaSo, tuoi: number): number | null {
  const lui = [0, 8, 7, 10, 2, 4, 5, 6, 9, 11, 1, 3]; // Mệnh, Tài, Tật, Phu Thê, Phúc, Quan, Nô, Di, Tử, Huynh, Phụ, Điền
  return tuoi >= 1 && tuoi <= 12 ? mod(l.menh + lui[tuoi - 1]) : null;
}

/** Cung vận tháng (tr.69-70). Tháng nhuận dùng chung cung với tháng chính. */
export function nguyetVan(l: LaSo, nam: number, thang: number): number {
  const goc = l.phai.nguyetVan === 'tieuVan' ? tieuVan(l, nam) : mod(nam - 4);
  return mod(goc - (l.dauVao.am.thang - 1) + l.dauVao.gio + (thang - 1));
}

/** Cung vận ngày (tr.70): mồng một ở cung tháng, mỗi ngày tiến một cung. */
export const nhatVan = (l: LaSo, nam: number, thang: number, ngay: number) => mod(nguyetVan(l, nam, thang) + ngay - 1);

/** Các sao lưu của một năm. Mười sao đầu theo tr.70-71, bảy sao sau đối chiếu với tuvi.vn. */
export function saoLuu(l: LaSo, nam: number): Record<string, number> {
  const can = mod(nam - 4, 10), chi = mod(nam - 4);
  const lt = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0][can], k = l.phai.kinhDa === 'lucSi' ? chieu(l) : 1;
  return {
    'Lưu Thái Tuế': chi, 'Lưu Tang Môn': mod(chi + 2), 'Lưu Bạch Hổ': mod(chi + 8), 'Lưu Thiên Khốc': mod(6 - chi), 'Lưu Thiên Hư': mod(6 + chi),
    'Lưu Lộc Tồn': lt, 'Lưu Kình Dương': mod(lt + k), 'Lưu Đà La': mod(lt - k), 'Lưu Thiên Mã': mod(2 - 3 * chi),
    'Lưu Văn Xương': mod(lt + 3), 'Lưu Văn Khúc': mod(11 - lt), 'Lưu Thiên Khôi': [1, 0, 11, 11, 1, 0, 6, 6, 3, 3][can], 'Lưu Thiên Việt': [7, 8, 9, 9, 7, 8, 2, 2, 5, 5][can],
    'Lưu Đào Hoa': mod(9 - 3 * chi), 'Lưu Hồng Loan': mod(3 - chi), 'Lưu Kiếp Sát': mod(5 - 3 * chi),
  };
}
export const tenChi = (i: number) => CHI[mod(i)];
