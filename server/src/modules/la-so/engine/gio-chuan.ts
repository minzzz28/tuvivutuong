// Đổi giờ đồng hồ lúc sinh ra giờ chuẩn (UTC+7). Trước 13/6/1975, đồng hồ ở Việt Nam có lúc chạy nhanh hơn 1 hoặc 2 giờ.
// Mốc theo "Tử vi hàm số" tr.9-10, đối chiếu với cơ sở dữ liệu múi giờ IANA (Asia/Ho_Chi_Minh, Asia/Hanoi) và báo Tiền Phong 29/4/2005.
import { soNgay, tuSoNgay, type NgayDuong } from './am-lich.ts';

export type Mien = 'bac' | 'nam';
export interface Lech { gio: 0 | 1 | 2; /** false: các nguồn ghi khác nhau, hoặc mỗi vùng dùng một giờ. */ chac: boolean }
type Moc = [tu: [number, number, number], bac: Lech, nam: Lech];
const lc = (gio: 0 | 1 | 2, chac = true): Lech => ({ gio, chac });
const MOC: Moc[] = [
  [[1943, 1, 1], lc(1), lc(1)],
  [[1945, 3, 15], lc(2), lc(2)],                  // sách ghi từ 1/4/1945
  [[1945, 9, 2], lc(0, false), lc(0, false)],     // sách ghi giờ Nhật còn dùng tới 31/3/1947
  [[1947, 4, 1], lc(1, false), lc(1, false)],     // vùng Pháp kiểm soát nhanh 1 giờ, vùng kháng chiến giữ UTC+7
  [[1954, 10, 1], lc(0), lc(1, false)],
  [[1955, 7, 1], lc(0), lc(0)],
  [[1960, 1, 1], lc(0), lc(1)],
  [[1975, 6, 13], lc(0), lc(0)],
];
const soMoc = ([nam, thang, ngay]: [number, number, number]) => soNgay({ ngay, thang, nam });

/** Đồng hồ ngày đó nhanh hơn giờ chuẩn mấy tiếng. */
export function lechGio(d: NgayDuong, mien: Mien): Lech {
  const j = soNgay(d); let kq = lc(0);
  for (const [tu, bac, nam] of MOC) if (j >= soMoc(tu)) kq = mien === 'bac' ? bac : nam;
  return kq;
}

/** Giờ đồng hồ ghi lúc sinh ra ngày, giờ chuẩn và giờ địa chi (0 = Tý). Có thể lùi sang ngày hôm trước. */
export function gioChuan(d: NgayDuong, gio: number, phut: number, lech: number): { ngay: NgayDuong; gio: number; phut: number; chi: number } {
  const p = gio * 60 + phut - lech * 60, lui = p < 0, g = lui ? p + 1440 : p;
  return { ngay: lui ? tuSoNgay(soNgay(d) - 1) : d, gio: Math.floor(g / 60), phut: g % 60, chi: Math.floor((g + 60) / 120) % 12 };
}
