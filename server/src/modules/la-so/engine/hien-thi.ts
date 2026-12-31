// Dữ liệu và phép tính phục vụ vẽ lá số kiểu truyền thống: hành của sao, cột trái/phải, can của cung, chủ mệnh...
import { CAN, CHI, TEN_CUNG, chuKy60, mod, tuHoa, type LaSo, type Sao } from './an-sao.ts';
import { soNgay, type NgayDuong } from './am-lich.ts';
import type { The } from './mieu-ham.ts';

export type Hanh = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
export interface KieuSao { hanh: Hanh; cot: 'giua' | 'trai' | 'phai'; dam: boolean; duong?: boolean }

// Mỗi dòng: sao cột trái (cát) | sao cột phải (hung). Dấu * là in đậm.
const BANG_SAO: Record<Hanh, string> = {
  Kim: 'Văn Xương*, Tấu Thư, Thai Phụ, Hoa Cái | Kình Dương*, Đà La*, Bạch Hổ, Trực Phù, Tử Phù, Thiên La, Địa Võng',
  Mộc: 'Bát Tọa*, Ân Quang, Đào Hoa, Đường Phù, Giải Thần, Hóa Lộc | Tang Môn, Tướng Quân',
  Thủy: 'Văn Khúc*, Hữu Bật*, Long Trì*, Tam Thai*, Hồng Loan, Thiên Hỉ, Thiên Y, Long Đức, Bác Sĩ, Lực Sĩ, Thanh Long, Thiếu Âm, Hóa Quyền, Hóa Khoa | Thiên Riêu, Thiên Khốc, Thiên Hư, Thiên Sứ, Lưu Hà, Hóa Kỵ',
  Hỏa: 'Thiên Khôi*, Thiên Việt*, Thiên Mã, Văn Tinh, Hỉ Thần, Thiên Quan, Thiên Giải, Thiếu Dương, Nguyệt Đức | Hỏa Tinh*, Linh Tinh*, Địa Không*, Địa Kiếp*, Thiên Hình, Kiếp Sát, Phá Toái, Phục Binh, Đại Hao, Tiểu Hao, Điếu Khách, Quan Phủ, Quan Phù, Thái Tuế, Tuế Phá, Phi Liêm, Đẩu Quân, Thiên Không',
  Thổ: 'Lộc Tồn*, Tả Phù*, Phượng Các*, Thiên Quý*, Thiên Trù, Thiên Đức, Phúc Đức, Thiên Phúc, Phong Cáo, Địa Giải, Thiên Thọ, Thiên Tài, Quốc Ấn | Cô Thần, Quả Tú, Bệnh Phù, Thiên Thương',
};
const CHINH: Record<string, [Hanh, boolean]> = {
  'Tử Vi': ['Thổ', true], 'Thiên Cơ': ['Mộc', false], 'Thái Dương': ['Hỏa', true], 'Vũ Khúc': ['Kim', false], 'Thiên Đồng': ['Thủy', true], 'Liêm Trinh': ['Hỏa', false], 'Thiên Phủ': ['Thổ', false],
  'Thái Âm': ['Thủy', false], 'Tham Lang': ['Thủy', false], 'Cự Môn': ['Thủy', false], 'Thiên Tướng': ['Thủy', true], 'Thiên Lương': ['Mộc', true], 'Thất Sát': ['Kim', true], 'Phá Quân': ['Thủy', false],
};
export const KIEU: Record<string, KieuSao> = {};
for (const [ten, [hanh, duong]] of Object.entries(CHINH)) KIEU[ten] = { hanh, duong, cot: 'giua', dam: true };
for (const [hanh, s] of Object.entries(BANG_SAO)) s.split(' | ').forEach((ds, i) => ds.split(', ').forEach(x => {
  KIEU[x.replace('*', '')] = { hanh: hanh as Hanh, cot: i ? 'phai' : 'trai', dam: x.endsWith('*') };
}));
/** Kiểu hiển thị của sao lưu lấy theo sao gốc. */
export const kieuSao = (ten: string): KieuSao | undefined => KIEU[ten.replace(/^Lưu (?!Hà)/, '')];

/** Những cung mà lá mẫu không ghi thế của sao (0 = Tý). Bộ tính vẫn giữ thế, vì luật hạn có xét Địa Kiếp hãm. */
const KHONG_GHI_THE: Record<string, number[]> = { 'Địa Kiếp': [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11], 'Văn Xương': [3, 9], 'Văn Khúc': [3, 9] };
export const theGhi = (s: Sao, cung: number): The | undefined => KHONG_GHI_THE[s.ten]?.includes(cung) ? undefined : s.the;

export const HANH_CUNG: Hanh[] = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];
export const TEN_NGAN = ['MỆNH', 'PHỤ', 'PHÚC', 'ĐIỀN', 'QUAN', 'NÔ', 'DI', 'TẬT', 'TÀI', 'TỬ', 'PHỐI', 'HUYNH'];

/** Can của một cung, khởi từ cung Dần theo can năm sinh. */
export const canCung = (l: LaSo, chi: number) => mod((l.can % 5) * 2 + 2 + mod(chi - 2), 10);
/** Tên ngắn của một cung khi lấy cung goc làm Mệnh (dùng cho đại vận, lưu niên). */
export const tenTheoGoc = (chi: number, goc: number) => TEN_NGAN[mod(chi - goc)];

const theoChi = (s: string) => s.split(', ');
const CHU_MENH = theoChi('Tham Lang, Cự Môn, Lộc Tồn, Văn Khúc, Liêm Trinh, Vũ Khúc, Phá Quân, Vũ Khúc, Liêm Trinh, Văn Khúc, Lộc Tồn, Cự Môn');
const CHU_THAN = theoChi('Linh Tinh, Thiên Tướng, Thiên Lương, Thiên Đồng, Văn Xương, Thiên Cơ, Hỏa Tinh, Thiên Tướng, Thiên Lương, Thiên Đồng, Văn Xương, Thiên Cơ');
export const chuMenh = (l: LaSo) => CHU_MENH[l.chi];
export const chuThan = (l: LaSo) => CHU_THAN[l.chi];
/** Cung có can trùng can năm sinh. Tuổi Tân, Nhâm có hai cung như vậy (Sửu và Mão, Tý và Dần) thì lấy Sửu, Tý, là cung lá mẫu hay ghi hơn. */
export const laiNhanCung = (l: LaSo) => TEN_CUNG[mod(CHI.findIndex((_, c) => canCung(l, c) === l.can) - l.menh)];

const ghep = (can: number, chi: number) => `${CAN[mod(can, 10)]} ${CHI[mod(chi)]}`;
export const canChiThang = (canNam: number, thang: number) => ghep(canNam * 2 + thang + 1, thang + 1);
export const canChiGio = (d: NgayDuong, gio: number) => ghep(((soNgay(d) + 9) % 10) * 2 + gio, gio);

const VONG_SINH: Hanh[] = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy'];
export function quanHeMenhCuc(l: LaSo): string {
  const m = l.napAm.split(' ').at(-1) as Hanh, c = ({ 2: 'Thủy', 3: 'Mộc', 4: 'Kim', 5: 'Thổ', 6: 'Hỏa' } as const)[l.cuc.so];
  const d = mod(VONG_SINH.indexOf(c) - VONG_SINH.indexOf(m), 5);
  return [`Mệnh và Cục cùng hành ${m}`, `Mệnh ${m} sinh Cục ${c}`, `Mệnh ${m} khắc Cục ${c}`, `Cục ${c} khắc Mệnh ${m}`, `Cục ${c} sinh Mệnh ${m}`][d];
}
/** Bốn sao lưu hóa của năm xem: tên hóa và cung. */
export function luuHoa(l: LaSo, nam: number): Record<string, number> {
  const r: Record<string, number> = {};
  tuHoa(mod(nam - 4, 10), l.phai).forEach((ten, i) => { r[`Lưu Hóa ${['Lộc', 'Quyền', 'Khoa', 'Kỵ'][i]}`] = l.cung.findIndex(c => c.sao.some(s => s.ten === ten)); });
  return r;
}
export { chuKy60 };
