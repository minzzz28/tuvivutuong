import { BadRequestException, type PipeTransform } from '@nestjs/common';
import type { YeuCauLapLaSo } from '@tuvivutuong/shared';

const loi = (thongBao: string) => new BadRequestException({ thongBao });

function soNguyen(giaTri: unknown, ten: string, tu: number, den: number): number {
  if (typeof giaTri !== 'number' || !Number.isInteger(giaTri) || giaTri < tu || giaTri > den) throw loi(`${ten} phải là số từ ${tu} tới ${den}`);
  return giaTri;
}

/** Kiểm tra dữ liệu gửi lên trước khi vào service. Ngày có thật hay không thì service kiểm tra. */
export class LapLaSoPipe implements PipeTransform<unknown, YeuCauLapLaSo> {
  transform(than: unknown): YeuCauLapLaSo {
    if (typeof than !== 'object' || than === null) throw loi('Thiếu thông tin ngày sinh');
    const v = than as Record<string, unknown>;
    if (v.lich !== 'duong' && v.lich !== 'am') throw loi('Hãy chọn lịch dương hoặc lịch âm');
    if (v.gioiTinh !== 'nam' && v.gioiTinh !== 'nu') throw loi('Hãy chọn giới tính');
    return {
      lich: v.lich,
      gioiTinh: v.gioiTinh,
      ngay: soNguyen(v.ngay, 'Ngày sinh', 1, v.lich === 'am' ? 30 : 31),
      thang: soNguyen(v.thang, 'Tháng sinh', 1, 12),
      nam: soNguyen(v.nam, 'Năm sinh', 1901, 2099),
      nhuan: v.lich === 'am' && v.nhuan === true,
      gio: soNguyen(v.gio, 'Giờ sinh', 0, 23),
      phut: soNguyen(v.phut, 'Phút sinh', 0, 59),
      muiGio: soNguyen(v.muiGio ?? 7, 'Múi giờ', 7, 9) as 7 | 8 | 9,
    };
  }
}
