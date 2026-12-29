// Gọi API thật trên bản build riêng ở dist-test, để không đụng tới server đang chạy bằng npm run dev.
import 'reflect-metadata';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { NestFactory } from '@nestjs/core';
import type { INestApplication } from '@nestjs/common';
import type { LaSoHienThi } from '@tuvivutuong/shared';

process.env.DATABASE_URL = ''; // .env trên máy không được ảnh hưởng tới bài kiểm tra

let app: INestApplication, goc: string;
const MAU = { lich: 'duong', ngay: 12, thang: 5, nam: 2003, nhuan: false, gio: 6, phut: 0, muiGio: 7, gioiTinh: 'nam' };

before(async () => {
  const dist = new URL('../../dist-test/', import.meta.url);
  const { AppModule } = await import(new URL('app.module.js', dist).href);
  const { cauHinhApp } = await import(new URL('cau-hinh-app.js', dist).href);
  app = await NestFactory.create(AppModule, { logger: false });
  cauHinhApp(app);
  await app.listen(0, '127.0.0.1');
  goc = await app.getUrl();
});
after(() => app?.close());

const goi = async (sua: object = {}) => {
  const res = await fetch(`${goc}/api/la-so`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...MAU, ...sua }) });
  return { ma: res.status, noiDung: await res.json() };
};
const lap = async (sua: object = {}): Promise<LaSoHienThi> => {
  const { ma, noiDung } = await goi(sua);
  assert.equal(ma, 200, JSON.stringify(noiDung));
  return noiDung;
};

test('Trả về đủ 12 cung, 14 chính tinh, 4 hóa', async () => {
  const l = await lap(), sao = l.cung.flatMap(c => c.sao);
  assert.equal(l.cung.length, 12);
  assert.equal(new Set(l.cung.map(c => c.ten)).size, 12);
  assert.equal(sao.filter(s => s.cot === 'giua').length, 14);
  assert.deepEqual(sao.flatMap(s => s.hoa ?? []).sort(), ['Khoa', 'Kỵ', 'Lộc', 'Quyền']);
  assert.equal(l.canChiNam, 'Quý Mùi');
  assert.equal(l.ngayAm, '12/4/2003');
});

test('Giờ Tý từ 23h tính ngày âm hôm sau, một giờ Tý ra một lá số', async () => {
  const [hoi, tyTruoc, tySau, suu] = await Promise.all([
    lap({ gio: 22, phut: 30 }), lap({ gio: 23, phut: 30 }), lap({ ngay: 13, gio: 0, phut: 30 }), lap({ ngay: 13, gio: 1, phut: 30 }),
  ]);
  assert.deepEqual([hoi, tyTruoc, tySau, suu].map(l => l.ngayAm), ['12/4/2003', '13/4/2003', '13/4/2003', '13/4/2003']);
  assert.deepEqual([hoi, tyTruoc, tySau, suu].map(l => l.gioSinh.split('giờ ')[1]), ['Hợi', 'Tý', 'Tý', 'Sửu']);
  assert.deepEqual(tyTruoc.cung, tySau.cung);
  assert.notDeepEqual(tySau.cung, suu.cung);
});

test('Lịch âm và lịch dương cùng một ngày ra cùng lá số', async () => {
  assert.deepEqual((await lap({ lich: 'am', ngay: 12, thang: 4 })).cung, (await lap()).cung);
  assert.equal((await lap({ lich: 'am', ngay: 1, thang: 6, nam: 2025, nhuan: true })).ngayDuong, '25/7/2025');
});

test('Đổi múi giờ về GMT+7, lùi qua nửa đêm thì lùi ngày', async () => {
  const l = await lap({ ngay: 1, thang: 5, nam: 1970, gio: 0, phut: 30, muiGio: 8 });
  const goc = await lap({ ngay: 30, thang: 4, nam: 1970, gio: 23, phut: 30 });
  assert.deepEqual(l.cung, goc.cung);
  assert.ok(l.luuY.some(x => x.includes('miền Nam dùng GMT+8')));
});

test('Dữ liệu sai thì báo lỗi 400 bằng tiếng Việt', async () => {
  const sai: [object, RegExp][] = [
    [{ ngay: 30, thang: 2 }, /không có ngày 30/],
    [{ ngay: 29, thang: 2, nam: 2023 }, /không có ngày 29/],
    [{ lich: 'am', ngay: 5, thang: 4, nhuan: true }, /không nhuận tháng 4/],
    [{ lich: 'am', ngay: 30, thang: 3 }, /không có ngày 30/], // tháng 3 năm Quý Mùi chỉ có 29 ngày
    [{ nam: 1800 }, /Năm sinh/], [{ gio: 24 }, /Giờ sinh/], [{ ngay: '12' }, /Ngày sinh/], [{ gioiTinh: '' }, /giới tính/],
  ];
  for (const [sua, mong] of sai) {
    const { ma, noiDung } = await goi(sua);
    assert.equal(ma, 400, JSON.stringify(sua));
    assert.match(noiDung.thongBao, mong);
  }
});

test('Chưa có database server vẫn chạy, địa chỉ lạ trả 404', async () => {
  assert.deepEqual(await (await fetch(`${goc}/api/suc-khoe`)).json(), { server: 'ok', database: 'chua_cau_hinh' });
  const res = await fetch(`${goc}/api/khong-co`);
  assert.equal(res.status, 404);
  assert.ok((await res.json()).thongBao);
});
