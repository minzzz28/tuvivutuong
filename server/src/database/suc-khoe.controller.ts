import { Controller, Get } from '@nestjs/common';
import type { SucKhoe } from '@tuvivutuong/shared';
import { DatabaseService } from './database.service.ts';

@Controller('suc-khoe')
export class SucKhoeController {
  constructor(private readonly database: DatabaseService) {}

  @Get()
  async xem(): Promise<SucKhoe> {
    return { server: 'ok', database: await this.database.trangThai() };
  }
}
