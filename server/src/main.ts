import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.ts';
import { cauHinhApp } from './cau-hinh-app.ts';
import { moiTruong } from './config/moi-truong.ts';

const app = await NestFactory.create(AppModule);
cauHinhApp(app);
await app.listen(moiTruong.port);
