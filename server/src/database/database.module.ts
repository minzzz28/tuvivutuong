import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service.ts';
import { SucKhoeController } from './suc-khoe.controller.ts';

@Global()
@Module({
  controllers: [SucKhoeController],
  providers: [DatabaseService],
  exports: [DatabaseService],
})
export class DatabaseModule {}
