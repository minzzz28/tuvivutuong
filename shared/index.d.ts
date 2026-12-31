// Kiểu dữ liệu client và server cùng dùng. Chỉ có kiểu, không có mã chạy.

export type Hanh = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
export type The = 'Miếu' | 'Vượng' | 'Đắc' | 'Bình' | 'Hãm';

/** Dữ liệu gửi lên POST /api/la-so */
export interface YeuCauLapLaSo {
  lich: 'duong' | 'am';
  ngay: number;
  thang: number;
  nam: number;
  /** Chỉ dùng với lịch âm: ngày sinh nằm trong tháng nhuận. */
  nhuan: boolean;
  gio: number;
  phut: number;
  /** Múi giờ của đồng hồ lúc sinh, GMT+7 tới GMT+9. */
  muiGio: 7 | 8 | 9;
  gioiTinh: 'nam' | 'nu';
}

export interface SaoHienThi {
  ten: string;
  hanh: Hanh;
  cot: 'giua' | 'trai' | 'phai';
  dam: boolean;
  /** Chỉ chính tinh có: true là dương (+), false là âm (-). */
  duong?: boolean;
  the?: The;
  /** Hóa đi kèm sao này. Mỗi hóa cũng có một dòng riêng trong danh sách sao. */
  hoa?: 'Lộc' | 'Quyền' | 'Khoa' | 'Kỵ';
}

export interface CungHienThi {
  /** 0 = Tý ... 11 = Hợi */
  viTri: number;
  chi: string;
  can: string;
  hanh: Hanh;
  duong: boolean;
  ten: string;
  laMenh: boolean;
  laThan: boolean;
  tuan: boolean;
  triet: boolean;
  /** Tuổi bắt đầu đại vận ở cung này. */
  daiVan: number;
  truongSinh: string;
  sao: SaoHienThi[];
}

export interface LaSoHienThi {
  ngayDuong: string;
  /** Ngày âm dùng để an sao. Sinh giờ Tý từ 23h thì là ngày âm hôm sau. */
  ngayAm: string;
  gioSinh: string;
  canChiNam: string;
  canChiThang: string;
  canChiNgay: string;
  canChiGio: string;
  amDuong: string;
  banMenh: string;
  cuc: string;
  quanHeMenhCuc: string;
  chuMenh: string;
  chuThan: string;
  laiNhanCung: string;
  cung: CungHienThi[];
  luuY: string[];
}

export interface LoiApi {
  thongBao: string;
}

export interface SucKhoe {
  server: 'ok';
  database: 'chua_cau_hinh' | 'da_ket_noi' | 'loi';
}
