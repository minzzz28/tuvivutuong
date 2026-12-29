import type { INestApplication } from '@nestjs/common';
import { LoiFilter } from './common/filters/loi.filter.ts';

/** Cấu hình chung cho cả lúc chạy thật và lúc kiểm thử. */
export function cauHinhApp(app: INestApplication) {
  app.setGlobalPrefix('api');
  app.useGlobalFilters(new LoiFilter());
  app.enableShutdownHooks();
}
