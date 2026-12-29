import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.ts';
import { LaSoModule } from './modules/la-so/la-so.module.ts';

@Module({ imports: [DatabaseModule, LaSoModule] })
export class AppModule {}
