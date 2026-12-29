import { Catch, HttpException, Logger, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common';
import type { LoiApi } from '@tuvivutuong/shared';

interface TraLoi {
  status(ma: number): { json(noiDung: LoiApi): void };
}

const MAC_DINH: Record<number, string> = { 400: 'Dữ liệu gửi lên không đọc được', 404: 'Không tìm thấy địa chỉ này' };

/** Mọi lỗi trả về cùng một dạng { thongBao }. Lỗi lạ chỉ ghi ở server, không lộ chi tiết ra ngoài. */
@Catch()
export class LoiFilter implements ExceptionFilter {
  private readonly logger = new Logger(LoiFilter.name);

  catch(loi: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<TraLoi>();
    if (loi instanceof HttpException) {
      const ma = loi.getStatus(), noiDung = loi.getResponse();
      const rieng = typeof noiDung === 'object' && 'thongBao' in noiDung ? String(noiDung.thongBao) : null;
      res.status(ma).json({ thongBao: rieng ?? MAC_DINH[ma] ?? 'Yêu cầu không thực hiện được' });
      return;
    }
    this.logger.error(loi instanceof Error ? loi.stack : String(loi));
    res.status(500).json({ thongBao: 'Server gặp lỗi, vui lòng thử lại sau' });
  }
}
