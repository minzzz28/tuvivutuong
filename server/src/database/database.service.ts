import { Injectable, Logger, type OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import type { SucKhoe } from '@tuvivutuong/shared';
import { moiTruong } from '../config/moi-truong.ts';
import { PrismaClient } from '../generated/prisma/client.ts';

/** Kết nối Prisma. Chưa có DATABASE_URL thì các phần không cần database vẫn chạy. */
@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private readonly prisma = moiTruong.databaseUrl
    ? new PrismaClient({ adapter: new PrismaPg({ connectionString: moiTruong.databaseUrl, connectionTimeoutMillis: 3000 }) })
    : null;

  /** Repository gọi hàm này để lấy Prisma. */
  get client(): PrismaClient {
    if (!this.prisma) throw new Error('Chưa cấu hình DATABASE_URL');
    return this.prisma;
  }

  async trangThai(): Promise<SucKhoe['database']> {
    if (!this.prisma) return 'chua_cau_hinh';
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return 'da_ket_noi';
    } catch (e) {
      this.logger.error('Không nối được database', e instanceof Error ? e.message : String(e));
      return 'loi';
    }
  }

  async onModuleDestroy() {
    await this.prisma?.$disconnect();
  }
}
