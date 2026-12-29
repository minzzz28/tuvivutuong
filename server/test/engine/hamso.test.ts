// Đối chiếu với "Tử vi hàm số" (Nguyễn Phát Lộc) và mốc đổi giờ.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHI, lapLaSo, viTriSao } from '../../src/modules/la-so/engine/an-sao.ts';
import { cungTreEm } from '../../src/modules/la-so/engine/van-han.ts';
import { gioChuan, lechGio } from '../../src/modules/la-so/engine/gio-chuan.ts';

const la = (nam: number, gio: number, gioiTinh: 'nam' | 'nu') => lapLaSo({ gioiTinh, gio, am: { ngay: 1, thang: 1, nam, nhuan: false } });

test('Hỏa Tinh, Linh Tinh đủ 12 tuổi, 12 giờ, hai chiều (tr.23-24)', () => {
  // cung khởi giờ Tý, rồi hàng trên và hàng dưới đi ngược chiều nhau
  const hoa: Record<string, string> = { 'Tý Thìn Thân': 'Dần', 'Sửu Tỵ Dậu': 'Mão', 'Dần Ngọ Tuất': 'Sửu', 'Mão Mùi Hợi': 'Dậu' };
  let n = 0;
  for (let i = 0; i < 12; i++) for (let h = 0; h < 12; h++) for (const g of ['nam', 'nu'] as const) {
    const l = la(1984 + i, h, g), s = l.thuan ? 1 : -1, khoi = CHI.indexOf(Object.entries(hoa).find(([k]) => k.split(' ').includes(CHI[i]))![1] as never);
    assert.equal(viTriSao(l, 'Hỏa Tinh'), (khoi + s * h + 24) % 12);
    assert.equal(viTriSao(l, 'Linh Tinh'), ((i % 4 === 2 ? 3 : 10) - s * h + 24) % 12); n += 2;
  }
  assert.equal(n, 576);
  const viDu = la(1989, 4, 'nu'); // tuổi Tỵ, giờ Thìn, âm nữ
  assert.equal(CHI[viTriSao(viDu, 'Hỏa Tinh')], 'Mùi'); assert.equal(CHI[viTriSao(la(1989, 4, 'nam'), 'Hỏa Tinh')], 'Hợi');
  assert.equal(CHI[viTriSao(la(1987, 2, 'nu'), 'Linh Tinh')], 'Thân'); assert.equal(CHI[viTriSao(la(1987, 2, 'nam'), 'Linh Tinh')], 'Tý');
});

test('Cung xem hạn trẻ em (tr.38)', () => {
  const l = la(2010, 3, 'nam'), ten = (t: number) => l.cung[cungTreEm(l, t)!].ten;
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(ten), ['Mệnh', 'Tài Bạch', 'Tật Ách', 'Phu Thê', 'Phúc Đức', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tử Tức', 'Huynh Đệ', 'Phụ Mẫu', 'Điền Trạch']);
  assert.equal(cungTreEm(l, 13), null);
});

test('Giờ đồng hồ khớp dữ liệu múi giờ của hệ thống', () => {
  const he = (nam: number, thang: number, ngay: number) => { // độ lệch UTC lúc 12h trưa ở Sài Gòn
    const t = new Date(Date.UTC(nam, thang - 1, ngay, 5)), s = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Ho_Chi_Minh', timeZoneName: 'longOffset' }).formatToParts(t).find(x => x.type === 'timeZoneName')!.value;
    return Number(s.match(/GMT\+(\d+)/)![1]) - 7;
  };
  for (let t = Date.UTC(1930, 0, 1); t < Date.UTC(1990, 0, 1); t += 86400e3) {
    const x = new Date(t), d = { ngay: x.getUTCDate(), thang: x.getUTCMonth() + 1, nam: x.getUTCFullYear() };
    assert.equal(lechGio(d, 'nam').gio, he(d.nam, d.thang, d.ngay), JSON.stringify(d));
  }
  assert.equal(lechGio({ ngay: 1, thang: 5, nam: 1970 }, 'bac').gio, 0);
  assert.deepEqual(gioChuan({ ngay: 1, thang: 5, nam: 1970 }, 7, 15, 1), { ngay: { ngay: 1, thang: 5, nam: 1970 }, gio: 6, phut: 15, chi: 3 });
  assert.deepEqual(gioChuan({ ngay: 1, thang: 5, nam: 1970 }, 0, 30, 1), { ngay: { ngay: 30, thang: 4, nam: 1970 }, gio: 23, phut: 30, chi: 0 });
});
