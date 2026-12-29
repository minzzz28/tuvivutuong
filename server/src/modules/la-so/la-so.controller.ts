import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import type { LaSoHienThi, YeuCauLapLaSo } from '@tuvivutuong/shared';
import { LapLaSoPipe } from './dto/lap-la-so.dto.ts';
import { LaSoService } from './la-so.service.ts';

@Controller('la-so')
export class LaSoController {
  constructor(private readonly laSo: LaSoService) {}

  /** Tính rồi trả về, không lưu gì. */
  @Post()
  @HttpCode(200)
  lap(@Body(new LapLaSoPipe()) yeuCau: YeuCauLapLaSo): LaSoHienThi {
    return this.laSo.lap(yeuCau);
  }
}
