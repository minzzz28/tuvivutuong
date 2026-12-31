import { BadRequestException, Injectable } from '@nestjs/common';
import type { CungHienThi, LaSoHienThi, SaoHienThi, YeuCauLapLaSo } from '@tuvivutuong/shared';
import { amSangDuong, duongSangAm, soNgay, thangNhuan, tuSoNgay, type NgayDuong } from './engine/am-lich.ts';
import { CAN, CHI, canChiNam, canChiNgay, lapLaSo, tuNgayDuong, type Cung, type LaSo, type Sao } from './engine/an-sao.ts';
import { gioChuan, lechGio } from './engine/gio-chuan.ts';
import { HANH_CUNG, canChiGio, canChiThang, canCung, chuMenh, chuThan, kieuSao, laiNhanCung, quanHeMenhCuc, theGhi } from './engine/hien-thi.ts';

const hai = (n: number) => String(n).padStart(2, '0');
const vietNgay = (d: { ngay: number; thang: number; nam: number }) => `${d.ngay}/${d.thang}/${d.nam}`;

@Injectable()
export class LaSoService {
  lap(yeuCau: YeuCauLapLaSo): LaSoHienThi {
    const ngaySinh = this.ngayDuong(yeuCau);
    // Đồng hồ ở Việt Nam có thời kỳ nhanh hơn giờ chuẩn, đổi về GMT+7 trước khi an sao
    const chuan = gioChuan(ngaySinh, yeuCau.gio, yeuCau.phut, yeuCau.muiGio - 7);
    const laSo = lapLaSo(tuNgayDuong(chuan.ngay, chuan.gio, yeuCau.gioiTinh));
    const am = laSo.dauVao.am;
    const ngayAnSao = amSangDuong(am); // sinh từ 23h thì là ngày hôm sau
    return {
      ngayDuong: vietNgay(ngaySinh),
      ngayAm: vietNgay(am) + (am.nhuan ? ' (tháng nhuận)' : ''),
      gioSinh: `${hai(yeuCau.gio)}:${hai(yeuCau.phut)}, giờ ${CHI[chuan.chi]}`,
      canChiNam: canChiNam(am.nam),
      canChiThang: canChiThang(laSo.can, am.thang),
      canChiNgay: canChiNgay(ngayAnSao),
      canChiGio: canChiGio(ngayAnSao, chuan.chi),
      amDuong: `${laSo.can % 2 ? 'Âm' : 'Dương'} ${yeuCau.gioiTinh === 'nam' ? 'Nam' : 'Nữ'}`,
      banMenh: laSo.napAm,
      cuc: laSo.cuc.ten,
      quanHeMenhCuc: quanHeMenhCuc(laSo),
      chuMenh: chuMenh(laSo),
      chuThan: chuThan(laSo),
      laiNhanCung: laiNhanCung(laSo),
      cung: laSo.cung.map(c => this.cung(laSo, c)),
      luuY: this.luuY(ngaySinh, yeuCau.muiGio, chuan),
    };
  }

  /** Ngày dương trên lịch lúc sinh. Báo lỗi nếu ngày không có thật. */
  private ngayDuong({ lich, ngay, thang, nam, nhuan }: YeuCauLapLaSo): NgayDuong {
    const d = { ngay, thang, nam };
    if (lich === 'duong') {
      if (tuSoNgay(soNgay(d)).ngay !== ngay) throw new BadRequestException({ thongBao: `Tháng ${thang}/${nam} không có ngày ${ngay}` });
      return d;
    }
    if (nhuan && thangNhuan(nam) !== thang) throw new BadRequestException({ thongBao: `Năm âm lịch ${nam} không nhuận tháng ${thang}` });
    try {
      return amSangDuong({ ...d, nhuan });
    } catch {
      throw new BadRequestException({ thongBao: `Tháng ${thang} âm lịch năm ${nam} không có ngày ${ngay}` });
    }
  }

  private cung(laSo: LaSo, c: Cung): CungHienThi {
    return {
      viTri: c.chi,
      chi: CHI[c.chi],
      can: CAN[canCung(laSo, c.chi)],
      hanh: HANH_CUNG[c.chi],
      duong: c.chi % 2 === 0,
      ten: c.ten,
      laMenh: c.chi === laSo.menh,
      laThan: c.laThan,
      tuan: c.tuan,
      triet: c.triet,
      daiVan: c.daiVan,
      truongSinh: c.sao.find(s => s.nhom === 'truongSinh')!.ten,
      sao: this.danhSachSao(c),
    };
  }

  /** Thứ tự trong ô: chính tinh, sao in đậm, hóa, rồi các sao còn lại. */
  private danhSachSao(c: Cung): SaoHienThi[] {
    const goc = c.sao.filter(s => s.nhom !== 'truongSinh').map(s => this.sao(s, c.chi));
    const chinh = goc.filter(s => s.cot === 'giua'), phu = goc.filter(s => s.cot !== 'giua');
    const hoa = c.sao.flatMap(s => s.hoa ? [this.saoTheoTen(`Hóa ${s.hoa}`)] : []);
    return [...chinh, ...phu.filter(s => s.dam), ...hoa, ...phu.filter(s => !s.dam)];
  }

  private sao(s: Sao, cung: number): SaoHienThi {
    return { ...this.saoTheoTen(s.ten), the: theGhi(s, cung), hoa: s.hoa };
  }

  private saoTheoTen(ten: string): SaoHienThi {
    const kieu = kieuSao(ten);
    if (!kieu) throw new Error(`Chưa có kiểu hiển thị cho sao ${ten}`);
    return { ten, hanh: kieu.hanh, cot: kieu.cot, dam: kieu.dam, duong: kieu.duong };
  }

  private luuY(ngay: NgayDuong, muiGio: number, chuan: { ngay: NgayDuong; gio: number; phut: number }): string[] {
    const ds: string[] = [], bac = lechGio(ngay, 'bac'), nam = lechGio(ngay, 'nam');
    if (muiGio !== 7) ds.push(`Đã đổi về giờ chuẩn GMT+7: ${hai(chuan.gio)}:${hai(chuan.phut)} ngày ${vietNgay(chuan.ngay)}.`);
    if (chuan.gio === 23) ds.push('Sinh từ 23h là giờ Tý, ngày âm tính theo ngày hôm sau.');
    if (bac.gio || nam.gio || !bac.chac || !nam.chac) {
      ds.push(bac.gio === nam.gio
        ? `Thời điểm này đồng hồ ở Việt Nam theo GMT+${7 + bac.gio}. Hãy kiểm tra ô múi giờ.`
        : `Thời điểm này miền Bắc dùng GMT+${7 + bac.gio}, miền Nam dùng GMT+${7 + nam.gio}. Hãy kiểm tra ô múi giờ.`);
    }
    if (!bac.chac || !nam.chac) ds.push('Khoảng 1945 tới 1955 mỗi vùng dùng một giờ, nên hỏi thêm người nhà.');
    return ds;
  }
}
