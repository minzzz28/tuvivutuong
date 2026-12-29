import { Module } from '@nestjs/common';
import { LaSoController } from './la-so.controller.ts';
import { LaSoService } from './la-so.service.ts';

@Module({
  controllers: [LaSoController],
  providers: [LaSoService],
  exports: [LaSoService],
})
export class LaSoModule {}
