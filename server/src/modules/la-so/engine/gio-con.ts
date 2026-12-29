// Các giờ sinh có dấu hiệu lúc sơ sinh, tính theo tháng, ngày và giờ âm ("Tử vi tổng hợp" tr.268-270).
// Chỉ dùng để hỏi lại chuyện hồi bé khi tìm giờ sinh. Không dùng để đoán thọ yểu.
import { mod, type DauVao } from './an-sao.ts';

export type DauHieu = 'khocDem' | 'khocDai' | 'giatMinh' | 'khoNuoi' | 'khoNuoiNhe';
//                        xuân          hạ          thu         đông
const KHOC_DEM  = [[6],        [9],        [0],       [3]];        // giờ dạ đề
const KHOC_DAI  = [[4, 10, 9], [0, 3, 7],  [2, 6, 1], [8, 5, 11]]; // giờ tướng quân
const GIAT_MINH = [[1, 7],     [4, 10],    [0, 6],    [3, 9]];     // giờ diêm vương

/** Cung dừng khi tính giờ kim sà: từ Tuất đếm thuận năm, nghịch tháng, thuận ngày, nghịch giờ. */
export const cungKimSa = ({ am, gio }: DauVao) => mod(10 + mod(am.nam - 4) - (am.thang - 1) + (am.ngay - 1) - gio);

export function dauHieuLucBe(v: DauVao): DauHieu[] {
  const mua = Math.floor((v.am.thang - 1) / 3), kq: DauHieu[] = [], k = cungKimSa(v);
  if (KHOC_DEM[mua].includes(v.gio)) kq.push('khocDem');
  if (KHOC_DAI[mua].includes(v.gio)) kq.push('khocDai');
  if (GIAT_MINH[mua].includes(v.gio)) kq.push('giatMinh');
  if (k % 6 === 4) kq.push(v.gioiTinh === 'nam' ? 'khoNuoi' : 'khoNuoiNhe'); // Thìn, Tuất
  if (k % 6 === 1) kq.push(v.gioiTinh === 'nu' ? 'khoNuoi' : 'khoNuoiNhe');  // Sửu, Mùi
  return kq;
}
