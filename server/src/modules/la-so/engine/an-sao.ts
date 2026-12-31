// An sao theo "Hi Di khảo luận" (Dương Thành, NXB Lao Động 2007). Số trang ghi sau mỗi công thức.
// Cung được đánh số 0..11 = Tý..Hợi. Đếm thuận là cộng, đếm nghịch là trừ.
import { duongSangAm, amSangDuong, soNgay, tuSoNgay, type NgayAm, type NgayDuong } from './am-lich.ts';
import { theDung, type BangThe, type The } from './mieu-ham.ts';

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const;
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'] as const;
export const TEN_CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'] as const;
export const mod = (n: number, m = 12) => ((n % m) + m) % m;

export type GioiTinh = 'nam' | 'nu';
export type Nhom = 'chinh' | 'thang' | 'gio' | 'ngay' | 'can' | 'chi' | 'locTon' | 'thaiTue' | 'truongSinh' | 'dacBiet';
export type Hoa = 'Lộc' | 'Quyền' | 'Khoa' | 'Kỵ';
export interface Sao { ten: string; nhom: Nhom; the?: The; hoa?: Hoa }
export interface Cung { chi: number; ten: string; laThan: boolean; sao: Sao[]; tuan: boolean; triet: boolean; daiVan: number }

/** Những chỗ các phái làm khác nhau. */
export interface Phai {
  /** Kình Dương, Đà La: 'lucSi' đi theo chiều âm dương (Hi Di tr.53, 227); 'locTon' luôn Kình trước, Đà sau Lộc Tồn. */
  kinhDa: 'lucSi' | 'locTon';
  /** Vòng Trường Sinh người âm nam, dương nữ: 'tuSinh' khởi ở Dần Thân Tỵ Hợi; 'tuChinh' khởi ở Tý Ngọ Mão Dậu (tr.58-60). */
  truongSinh: 'tuSinh' | 'tuChinh';
  /** Tuổi Canh: Hóa Khoa, Hóa Kỵ đi với Đồng, Âm (Hi Di tr.64) hay Âm, Đồng. */
  hoaCanh: 'dongAm' | 'amDong';
  /** Tiểu vận: thuận nghịch theo âm dương (Hi Di tr.68) hay nam thuận, nữ nghịch. */
  tieuVan: 'amDuong' | 'namNu';
  /** Tháng Giêng của vận tháng đếm từ cung tiểu vận (Hi Di tr.69) hay từ cung lưu Thái Tuế. */
  nguyetVan: 'tieuVan' | 'thaiTue';
  /** Lưu Hà của tuổi Canh và Tân: Hi Di tr.54 ghi Mão, Thìn; tuvi.vn ghi Thìn, Mão. */
  luuHa: 'maoThin' | 'thinMao';
  /** Văn Tinh của tuổi Nhâm: Hi Di ghi Dần (Lộc Tồn đếm tới 4 như chín can kia); tuvi.vn ghi Dậu. */
  vanTinhNham: 'dan' | 'dau';
  /** Thiên Hỉ của tuổi Thìn: đối cung Hồng Loan (Tỵ) như mọi tuổi khác, hay ở Tý như tuvi.vn. */
  thienHiThin: 'doiCung' | 'cungTy';
  /** Bảng miếu, vượng, đắc, bình, hãm của 14 chính tinh. */
  mieuHam: BangThe;
  /** Sinh từ 23h tới 0h tính sang ngày hôm sau (23) hay vẫn ngày cũ (0). */
  doiNgay: 0 | 23;
}
export const HI_DI: Phai = { kinhDa: 'lucSi', truongSinh: 'tuSinh', hoaCanh: 'dongAm', tieuVan: 'amDuong', nguyetVan: 'tieuVan', luuHa: 'maoThin', vanTinhNham: 'dan', thienHiThin: 'doiCung', mieuHam: 'hiDi', doiNgay: 0 };
/** Cách dùng mặc định. Đã đối chiếu với các lá số trên tuvi.vn (test/tuvivn.test.ts). */
export const PHO_BIEN: Phai = { ...HI_DI, kinhDa: 'locTon', tieuVan: 'namNu', hoaCanh: 'amDong', luuHa: 'thinMao', vanTinhNham: 'dau', thienHiThin: 'cungTy', mieuHam: 'phoBien', doiNgay: 23 };

export interface DauVao {
  gioiTinh: GioiTinh;
  /** Giờ sinh theo địa chi: 0 = Tý ... 11 = Hợi. */
  gio: number;
  am: NgayAm;
}
export interface LaSo {
  dauVao: DauVao; phai: Phai;
  can: number; chi: number; thuan: boolean;
  cuc: { so: 2 | 3 | 4 | 5 | 6; ten: string };
  napAm: string;
  menh: number; than: number;
  cung: Cung[];
}

const TEN_CUC = { 2: 'Thủy nhị cục', 3: 'Mộc tam cục', 4: 'Kim tứ cục', 5: 'Thổ ngũ cục', 6: 'Hỏa lục cục' } as const;
// Bảng tr.33: hàng theo cặp cung an Mệnh (Tý Sửu, Dần Mão, Thìn Tỵ, Ngọ Mùi, Thân Dậu, Tuất Hợi), cột theo can Giáp Kỷ ... Mậu Quý
const CUC = [[2, 6, 5, 3, 4], [6, 5, 3, 4, 2], [3, 4, 2, 6, 5], [5, 3, 4, 2, 6], [4, 2, 6, 5, 3], [6, 5, 3, 4, 2]] as const;
const NAP_AM = ['Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc',
  'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạc Kim',
  'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Dịch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy']; // tr.28-30

const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];         // tr.52
const LUU_HA = [9, 10, 7, 8, 5, 6, 3, 4, 11, 2];         // tr.54
const THIEN_TRU = [5, 6, 0, 5, 6, 8, 2, 6, 9, 10];
const THIEN_QUAN = [7, 4, 5, 2, 3, 9, 11, 9, 10, 6];
const THIEN_PHUC = [9, 8, 0, 11, 3, 2, 6, 5, 6, 5];
const KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
const VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
const VONG_LOC_TON = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỉ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'];
const VONG_THAI_TUE = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'];
const VONG_TRUONG_SINH = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
// Tứ hóa tr.64: Lộc, Quyền, Khoa, Kỵ. Hàng Tân sách in "Cơ" cho Hóa Lộc, nhưng lá số mẫu tr.374 là Cự Môn.
const TU_HOA: string[][] = [
  ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
  ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'], ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
  ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'], ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
  ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thái Âm'], ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
  ['Thiên Lương', 'Tử Vi', 'Tả Phù', 'Vũ Khúc'], ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'],
];
const TEN_HOA: Hoa[] = ['Lộc', 'Quyền', 'Khoa', 'Kỵ'];

/** Bốn sao được hóa Lộc, Quyền, Khoa, Kỵ theo can. */
export const tuHoa = (can: number, phai: Phai) => can === 6 && phai.hoaCanh === 'amDong' ? ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'] : TU_HOA[can];

/** Cung an Tử Vi theo số cục và ngày sinh âm (tr.45-46). */
export function anTuVi(cuc: number, ngay: number): number {
  const q = Math.ceil(ngay / cuc), muon = q * cuc - ngay;
  return mod(2 + q - 1 + (muon % 2 === 0 ? muon : -muon));
}

export function lapLaSo(dauVao: DauVao, phai: Phai = PHO_BIEN): LaSo {
  const { am, gio: h, gioiTinh } = dauVao;
  if (!Number.isInteger(h) || h < 0 || h > 11) throw new Error('Giờ sinh phải từ 0 (Tý) tới 11 (Hợi)');
  if (am.thang < 1 || am.thang > 12 || am.ngay < 1 || am.ngay > 30) throw new Error('Ngày tháng âm không hợp lệ');
  const can = mod(am.nam - 4, 10), chi = mod(am.nam - 4), t = am.thang - 1, d = am.ngay - 1;
  const thuan = (can % 2 === 0) === (gioiTinh === 'nam'); // dương nam, âm nữ
  const s = thuan ? 1 : -1;
  const menh = mod(2 + t - h), than = mod(2 + t + h); // tr.36-37
  const soCuc = CUC[Math.floor(menh / 2)][can % 5];

  const cung: Cung[] = CHI.map((_, i) => ({
    chi: i, ten: TEN_CUNG[mod(i - menh)], laThan: i === than, sao: [], tuan: false, triet: false,
    daiVan: soCuc + 10 * mod(s * (i - menh)), // tr.65
  }));
  const vt: Record<string, number> = {};
  const dat = (nhom: Nhom, ten: string, viTri: number) => {
    const p = mod(viTri); vt[ten] = p;
    const the = theDung(ten, p, phai.mieuHam);
    cung[p].sao.push(the ? { ten, nhom, the } : { ten, nhom });
  };

  // 14 chính tinh (tr.43-48)
  const tv = anTuVi(soCuc, am.ngay), ph = mod(4 - tv);
  dat('chinh', 'Tử Vi', tv); dat('chinh', 'Thiên Cơ', tv - 1); dat('chinh', 'Thái Dương', tv - 3);
  dat('chinh', 'Vũ Khúc', tv - 4); dat('chinh', 'Thiên Đồng', tv - 5); dat('chinh', 'Liêm Trinh', tv - 8);
  ['Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát'].forEach((x, i) => dat('chinh', x, ph + i));
  dat('chinh', 'Phá Quân', ph + 10);

  // Sao tháng (tr.48-49)
  dat('thang', 'Tả Phù', 4 + t); dat('thang', 'Hữu Bật', 10 - t); dat('thang', 'Thiên Hình', 9 + t);
  dat('thang', 'Thiên Riêu', 1 + t); dat('thang', 'Thiên Y', 1 + t); dat('thang', 'Thiên Giải', 8 + t); dat('thang', 'Địa Giải', 7 + t);

  // Sao giờ (tr.49-51)
  dat('gio', 'Văn Xương', 10 - h); dat('gio', 'Văn Khúc', 4 + h); dat('gio', 'Địa Không', 11 - h); dat('gio', 'Địa Kiếp', 11 + h);
  const nhom3 = chi % 4; // 0: Thân Tý Thìn, 1: Tỵ Dậu Sửu, 2: Dần Ngọ Tuất, 3: Hợi Mão Mùi
  dat('gio', 'Hỏa Tinh', [2, 3, 1, 9][nhom3] + s * h); dat('gio', 'Linh Tinh', (nhom3 === 2 ? 3 : 10) - s * h);
  dat('gio', 'Thai Phụ', 6 + h); dat('gio', 'Phong Cáo', 2 + h);

  // Sao ngày (tr.51-52)
  dat('ngay', 'Tam Thai', vt['Tả Phù'] + d); dat('ngay', 'Bát Tọa', vt['Hữu Bật'] - d);
  dat('ngay', 'Ân Quang', vt['Văn Xương'] + d - 1); dat('ngay', 'Thiên Quý', vt['Văn Khúc'] - d + 1);

  // Sao can (tr.52-54)
  const lt = LOC_TON[can], kd = phai.kinhDa === 'lucSi' ? s : 1;
  dat('can', 'Lộc Tồn', lt); dat('can', 'Kình Dương', lt + kd); dat('can', 'Đà La', lt - kd);
  dat('can', 'Thiên Khôi', KHOI[can]); dat('can', 'Thiên Việt', VIET[can]);
  dat('can', 'Văn Tinh', phai.vanTinhNham === 'dau' && can === 8 ? 9 : lt + 3); dat('can', 'Đường Phù', lt + 5); dat('can', 'Quốc Ấn', lt - 4);
  dat('can', 'Lưu Hà', phai.luuHa === 'thinMao' && (can === 6 || can === 7) ? 10 - can : LUU_HA[can]); dat('can', 'Thiên Trù', THIEN_TRU[can]);
  dat('can', 'Thiên Quan', THIEN_QUAN[can]); dat('can', 'Thiên Phúc', THIEN_PHUC[can]);
  VONG_LOC_TON.forEach((x, i) => dat('locTon', x, lt + s * i));

  // Sao chi (tr.55-58)
  VONG_THAI_TUE.forEach((x, i) => dat('thaiTue', x, chi + i));
  dat('chi', 'Thiên Không', chi + 1); dat('chi', 'Thiên Đức', chi + 9); dat('chi', 'Nguyệt Đức', 5 + chi);
  dat('chi', 'Kiếp Sát', 5 - 3 * chi); dat('chi', 'Phá Toái', 5 - 4 * chi);
  dat('chi', 'Long Trì', 4 + chi); dat('chi', 'Phượng Các', 10 - chi); dat('chi', 'Giải Thần', 10 - chi);
  dat('chi', 'Hoa Cái', 4 - 3 * chi); dat('chi', 'Hồng Loan', 3 - chi); dat('chi', 'Thiên Hỉ', phai.thienHiThin === 'cungTy' && chi === 4 ? 0 : 9 - chi);
  dat('chi', 'Đào Hoa', 9 - 3 * chi); dat('chi', 'Thiên Mã', 2 - 3 * chi);
  const co = [2, 5, 8, 11][Math.floor(mod(chi + 1) / 3)];
  dat('chi', 'Cô Thần', co); dat('chi', 'Quả Tú', co - 4);
  dat('chi', 'Thiên Khốc', 6 - chi); dat('chi', 'Thiên Hư', 6 + chi);
  dat('chi', 'Thiên Tài', menh + chi); dat('chi', 'Thiên Thọ', than + chi); dat('chi', 'Đẩu Quân', chi - t + h);

  // Vòng Trường Sinh (tr.58-60)
  const ts = !thuan && phai.truongSinh === 'tuChinh' ? { 2: 0, 5: 0, 6: 6, 3: 3, 4: 9 }[soCuc] : { 2: 8, 5: 8, 6: 2, 3: 11, 4: 5 }[soCuc];
  VONG_TRUONG_SINH.forEach((x, i) => dat('truongSinh', x, ts + s * i));

  // Sao cố định, Tuần, Triệt (tr.61-63)
  dat('dacBiet', 'Thiên La', 4); dat('dacBiet', 'Địa Võng', 10); dat('dacBiet', 'Thiên Thương', menh + 5); dat('dacBiet', 'Thiên Sứ', menh + 7);
  const tu = mod(chi - can - 2); cung[tu].tuan = cung[mod(tu + 1)].tuan = true;
  const tr = 8 - 2 * (can % 5); cung[tr].triet = cung[tr + 1].triet = true;

  // Tứ hóa (tr.63-64)
  tuHoa(can, phai).forEach((ten, i) => { cung[vt[ten]].sao.find(x => x.ten === ten)!.hoa = TEN_HOA[i]; });

  return { dauVao, phai, can, chi, thuan, cuc: { so: soCuc, ten: TEN_CUC[soCuc] }, napAm: NAP_AM[Math.floor(chuKy60(can, chi) / 2)], menh, than, cung };
}

export const chuKy60 = (can: number, chi: number) => mod(6 * can - 5 * chi, 60);
export const canChiNam = (nam: number) => `${CAN[mod(nam - 4, 10)]} ${CHI[mod(nam - 4)]}`;
export const canChiNgay = (d: NgayDuong) => { const j = soNgay(d); return `${CAN[mod(j + 9, 10)]} ${CHI[mod(j + 1)]}`; };

/** Từ ngày dương và giờ đồng hồ ra dữ liệu lập lá số. */
export function tuNgayDuong(d: NgayDuong, gio: number, gioiTinh: GioiTinh, phai: Phai = PHO_BIEN, mui = 7): DauVao {
  const quaNgay = gio >= 23 && phai.doiNgay === 23;
  const am = duongSangAm(quaNgay ? tuSoNgay(soNgay(d) + 1) : d, mui);
  return { am, gio: Math.floor(mod(gio + 1, 24) / 2), gioiTinh };
}

export const viTriSao = (l: LaSo, ten: string) => l.cung.findIndex(c => c.sao.some(x => x.ten === ten));
export { amSangDuong, duongSangAm };
