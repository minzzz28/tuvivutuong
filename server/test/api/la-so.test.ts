// Gọi API thật trên bản build riêng ở dist-test, để không đụng tới server đang chạy bằng npm run dev.
import 'reflect-metadata';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { NestFactory } from '@nestjs/core';
import type { INestApplication } from '@nestjs/common';
import type { LaSoHienThi } from '@tuvivutuong/shared';
import { MAU_1911 } from './mau-1911.ts';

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

test('Can chi tháng, ngày, giờ, quan hệ Mệnh Cục và lai nhân cung khớp hai lá số tuvi.vn', async () => {
  const chung = { ngay: 1, thang: 1, nam: 1911, phut: 30 };
  const mong: [number, string, string, string][] = [
    [12, 'Giáp Ngọ', 'Mệnh Kim khắc Cục Mộc', 'Tử Tức'],
    [4, 'Canh Dần', 'Cục Thổ sinh Mệnh Kim', 'Nô Bộc'],
  ];
  for (const [gio, canChiGio, quanHe, laiNhan] of mong) {
    const l = await lap({ ...chung, gio });
    assert.deepEqual([l.canChiNam, l.canChiThang, l.canChiNgay, l.canChiGio], ['Canh Tuất', 'Kỷ Sửu', 'Tân Mùi', canChiGio]);
    assert.equal(l.quanHeMenhCuc, quanHe);
    assert.equal(l.laiNhanCung, laiNhan);
  }
});

test('Sinh từ 23h thì can chi ngày, giờ theo ngày hôm sau', async () => {
  const [truoc, sau] = await Promise.all([lap({ gio: 23, phut: 30 }), lap({ ngay: 13, gio: 0, phut: 30 })]);
  assert.deepEqual([truoc.canChiNgay, truoc.canChiGio], [sau.canChiNgay, sau.canChiGio]);
  assert.match(truoc.canChiGio, / Tý$/);
  assert.notEqual(truoc.canChiNgay, (await lap({ gio: 22 })).canChiNgay);
});

test('Chính tinh có dấu âm dương, sao khác thì không', async () => {
  const sao = (await lap()).cung.flatMap(c => c.sao);
  assert.ok(sao.every(s => (s.cot === 'giua') === (typeof s.duong === 'boolean')));
  assert.deepEqual(['Tử Vi', 'Thiên Cơ', 'Thiên Lương', 'Phá Quân'].map(t => sao.find(s => s.ten === t)!.duong), [true, false, true, false]);
});

test('Cung, đại vận, Trường Sinh và mọi sao gốc của hai lá số khớp tuvi.vn', async t => {
  let n = 0;
  for (const m of MAU_1911) {
    const l = await lap({ ngay: 1, thang: 1, nam: 1911, gio: m.gio, phut: 30 });
    for (const c of l.cung) {
      const [ten, daiVan, , , , trangSinh, sao] = m.o[c.chi];
      assert.deepEqual([c.ten, c.daiVan, c.truongSinh], [ten, daiVan, trangSinh], `${m.gio}h ${c.chi}`);
      const web = sao.split(', ').filter(s => !s.startsWith('L.')).sort(); // sao lưu thuộc phần xem hạn
      const may = c.sao.map(s => s.the ? `${s.ten} ${s.the[0]}` : s.ten).sort();
      assert.deepEqual(may, web, `${m.gio}h ${c.chi}`);
      n += 3 + web.length;
    }
  }
  t.diagnostic(`${n} mục khớp`);
});

test('Địa Kiếp chỉ ghi thế ở Dần, Văn Xương và Văn Khúc không ghi ở Mão, Dậu', async () => {
  // Đủ 12 giờ sinh thì ba sao này đi qua đủ 12 cung
  const thay: Record<string, string[]> = { 'Địa Kiếp': [], 'Văn Xương': [], 'Văn Khúc': [] };
  for (const l of await Promise.all(Array.from({ length: 12 }, (_, i) => lap({ gio: i * 2 })))) {
    for (const c of l.cung) for (const s of c.sao) if (s.ten in thay && !s.the) thay[s.ten].push(c.chi);
  }
  assert.deepEqual(thay['Văn Xương'].sort(), ['Dậu', 'Mão']);
  assert.deepEqual(thay['Văn Khúc'].sort(), ['Dậu', 'Mão']);
  assert.equal(thay['Địa Kiếp'].length, 11);
  assert.equal(thay['Địa Kiếp'].includes('Dần'), false);
});
