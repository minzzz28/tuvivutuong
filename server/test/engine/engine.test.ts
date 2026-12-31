import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHI, HI_DI, PHO_BIEN, anTuVi, canChiNam, canChiNgay, lapLaSo, tuNgayDuong, viTriSao, type Phai } from '../../src/modules/la-so/engine/an-sao.ts';
import { duongSangAm, amSangDuong, soNgay, thangNhuan, tuSoNgay } from '../../src/modules/la-so/engine/am-lich.ts';
import { daiVan, luuDaiVan, nguyetVan, nhatVan, saoLuu, tieuVan } from '../../src/modules/la-so/engine/van-han.ts';
import { laiNhanCung } from '../../src/modules/la-so/engine/hien-thi.ts';
import { theDung } from '../../src/modules/la-so/engine/mieu-ham.ts';
import { MAU } from './laso-mau.ts';

const C = (s: string) => CHI.indexOf(s as never);
let soSao = 0;

for (const m of MAU) test(`Lá số ${m.ten} (tr.${m.trang}) khớp với sách`, () => {
  const l = lapLaSo({ gioiTinh: m.gioi, gio: m.gio, am: { ngay: m.ngay, thang: m.thang, nam: m.nam, nhuan: false } }, HI_DI);
  assert.equal(l.cuc.so, m.cuc); assert.equal(CHI[l.menh], m.menh); assert.equal(CHI[l.than], m.than);
  const sai: string[] = [];
  for (const [cung, ds] of Object.entries(m.sao)) for (const ten of ds.split(', ')) {
    if (ten.endsWith('*')) continue;
    soSao++;
    const p = viTriSao(l, ten);
    if (p !== C(cung)) sai.push(`${ten}: sách ${cung}, máy ${p < 0 ? 'không có' : CHI[p]}`);
  }
  assert.deepEqual(sai, []);
  for (const [ten, h] of Object.entries(m.hoa)) assert.equal(l.cung[viTriSao(l, ten)].sao.find(s => s.ten === ten)!.hoa, h, ten);
  assert.equal(l.cung.filter(c => c.tuan).map(c => CHI[c.chi]).join(' '), m.tuan);
  assert.equal(l.cung.filter(c => c.triet).map(c => CHI[c.chi]).join(' '), m.triet);
  for (const [cung, v] of Object.entries(m.vanCung)) assert.equal(l.cung[C(cung)].daiVan, v, `đại vận ${cung}`);
});

test('Bảng an Tử Vi theo cục và ngày (tr.44-45)', () => {
  const thuTu = ['Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Thìn', 'Dậu', 'Mão', 'Tuất', 'Dần', 'Sửu', 'Tý', 'Hợi'];
  const bang: Record<number, string> = {
    2: '8 9|10 11|12 13|14 15|6 7 30|16 17|4 28 29|18 19|2 3 26 27|1 24 25|22 23|20 21',
    3: '4 12 14|7 15 17|10 18 20|13 21 23|1 9 11|16 24 26|6 8|19 27 29|3 5|2 28|25|22 30',
    4: '6 16 19 25|10 20 23 29|14 24 27|18 28|2 12 15 21|22|8 11 17|26|4 7 13|3 9|5|1 30',
    5: '8 20 24|1 13 25 29|6 18 30|11 23|3 15 19 27|16 28|10 14 22|21|5 9 17|4 12|7|2 26',
    6: '10 24 29|2 16 30|8 22|14 28|4 18 23|1 20|12 17 27|7 26|6 11 21|5 15 25|9 19|3 13',
  };
  const inSot: Record<string, number[]> = { 2: [5] }; // sách in sót ngày 5 của Thủy cục; công thức cho ra Mão
  const lech: string[] = [];
  for (const [cuc, s] of Object.entries(bang)) {
    const co = new Set<number>();
    s.split('|').forEach((o, i) => o.split(' ').map(Number).forEach(ng => {
      co.add(ng);
      if (anTuVi(+cuc, ng) !== C(thuTu[i])) lech.push(`cục ${cuc} ngày ${ng}: bảng ${thuTu[i]}, công thức ${CHI[anTuVi(+cuc, ng)]}`);
    }));
    assert.deepEqual(Array.from({ length: 30 }, (_, i) => i + 1).filter(x => !co.has(x)), inSot[cuc] ?? []);
  }
  assert.deepEqual(lech, []);
});

test('Thí dụ tính vận trong sách', () => {
  // tr.68: âm nữ Ất Mão, năm Quý Mùi 2003, tiểu vận ở Tỵ
  const nu = lapLaSo({ gioiTinh: 'nu', gio: 10, am: { ngay: 24, thang: 6, nam: 1975, nhuan: false } }, HI_DI);
  assert.equal(CHI[nu.menh], 'Dậu'); assert.equal(nu.cuc.so, 2); // tr.33-35
  assert.equal(CHI[tieuVan(nu, 2003)], 'Tỵ');
  // tr.379: nữ Quý Mão, năm 1999 tiểu hạn ở Sửu. tr.380-381: nam Mậu Tý, năm Ất Hợi vào cung Vũ Sát, Địa Kiếp (Dậu)
  const [, , , , a, b] = MAU.map(m => lapLaSo({ gioiTinh: m.gioi, gio: m.gio, am: { ngay: m.ngay, thang: m.thang, nam: m.nam, nhuan: false } }, HI_DI));
  assert.equal(CHI[tieuVan(a, 1999)], 'Sửu'); assert.equal(CHI[tieuVan(b, 1995)], 'Dậu');
  // tr.66: dương nam Thủy cục, Mệnh ở Ngọ: 22 tuổi ở Thân, 23 Dần, 24 Sửu, 25 Dần, 26 Mão, 28 Tỵ, 31 về Thân, 32 Dậu
  const nam = lapLaSo({ gioiTinh: 'nam', gio: 0, am: { ngay: 1, thang: 5, nam: 1978, nhuan: false } }, HI_DI);
  const thu = { ...nam, menh: 6, cuc: { so: 2 as const, ten: '' } };
  assert.equal(CHI[daiVan(thu, 30)!.cung], 'Thân');
  assert.deepEqual([22, 23, 24, 25, 26, 27, 28, 31, 32].map(t => CHI[luuDaiVan(thu, t)!]), ['Thân', 'Dần', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Thân', 'Dậu']);
  // tr.70: từ cung tiểu vận Mão, sinh tháng 11 giờ Dần thì tháng Giêng ở Mùi, tháng Hai ở Thân
  const dd = lapLaSo({ gioiTinh: 'nam', gio: 2, am: { ngay: 19, thang: 11, nam: 1957, nhuan: false } }, { ...HI_DI, nguyetVan: 'thaiTue' });
  assert.equal(CHI[nguyetVan(dd, 2011, 1)], 'Mùi'); assert.equal(CHI[nguyetVan(dd, 2011, 2)], 'Thân'); // 2011 Tân Mão: Thái Tuế ở Mão
  assert.equal(CHI[nhatVan(dd, 2011, 1, 3)], 'Dậu');
  // tr.70-71: sao lưu
  assert.equal(CHI[saoLuu(b, 2004)['Lưu Thiên Khốc']], 'Tuất'); assert.equal(CHI[saoLuu(b, 2003)['Lưu Thiên Hư']], 'Sửu');
  assert.equal(CHI[saoLuu(b, 2003)['Lưu Tang Môn']], 'Dậu'); assert.equal(CHI[saoLuu(b, 1991)['Lưu Thiên Mã']], 'Tỵ');
});

test('Lịch âm Việt Nam', () => {
  const am = (n: number, t: number, y: number, mui = 7) => { const a = duongSangAm({ ngay: n, thang: t, nam: y }, mui); return `${a.ngay}/${a.thang}${a.nhuan ? 'n' : ''}/${a.nam}`; };
  assert.equal(am(21, 1, 1985), '1/1/1985'); assert.equal(am(20, 2, 1985, 8), '1/1/1985'); // Tết Việt Nam sớm hơn Trung Quốc một tháng
  assert.equal(am(17, 2, 2007), '1/1/2007'); assert.equal(am(18, 2, 2007, 8), '1/1/2007');
  assert.equal(am(29, 1, 1968), '1/1/1968'); assert.equal(am(17, 2, 2026), '1/1/2026');
  assert.equal(am(23, 12, 2026), '15/11/2026'); assert.equal(canChiNgay({ ngay: 23, thang: 12, nam: 2026 }), 'Tân Mùi'); // đối chiếu tuvi.vn
  assert.equal(am(12, 5, 2003), '12/4/2003'); assert.equal(canChiNam(2003), 'Quý Mùi');
  assert.equal(thangNhuan(2023), 2); assert.equal(thangNhuan(2025), 6); assert.equal(thangNhuan(2026), 0);
  for (let j = soNgay({ ngay: 1, thang: 1, nam: 1900 }); j < soNgay({ ngay: 1, thang: 1, nam: 2100 }); j += 7) assert.equal(soNgay(amSangDuong(duongSangAm(tuSoNgay(j)))), j);
});

test('Hai tháng có trăng non cách nửa đêm chưa tới 30 giây bắt đầu theo tuvi.vn', () => {
  const am = (n: number, t: number, y: number, mui = 7) => { const a = duongSangAm({ ngay: n, thang: t, nam: y }, mui); return `${a.ngay}/${a.thang}${a.nhuan ? 'n' : ''}`; };
  assert.deepEqual([am(19, 6, 1944), am(20, 6, 1944), am(21, 6, 1944), am(16, 7, 1944), am(19, 7, 1944), am(20, 7, 1944)], ['29/4n', '30/4n', '1/5', '26/5', '29/5', '1/6']);
  assert.deepEqual([am(6, 7, 1967), am(7, 7, 1967), am(8, 7, 1967), am(5, 8, 1967), am(6, 8, 1967)], ['29/5', '30/5', '1/6', '29/6', '1/7']);
  assert.deepEqual([am(20, 6, 1944, 8), am(7, 7, 1967, 8)], ['30/4n', '30/5']); // múi giờ 8 không bị cộng thêm lần nữa
  assert.deepEqual(amSangDuong({ ngay: 1, thang: 6, nam: 1967, nhuan: false }), { ngay: 8, thang: 7, nam: 1967 });
});

test('Giờ Tý và đổi ngày', () => {
  const d = { ngay: 12, thang: 5, nam: 2003 };
  assert.deepEqual([tuNgayDuong(d, 23, 'nam').am.ngay, tuNgayDuong(d, 23, 'nam').gio], [13, 0]); // mặc định: giờ Tý tính ngày âm hôm sau
  assert.equal(tuNgayDuong(d, 23, 'nam', HI_DI).am.ngay, 12);
  assert.equal(tuNgayDuong(d, 23, 'nam', { ...HI_DI, doiNgay: 23 }).am.ngay, 13);
  assert.equal(tuNgayDuong(d, 0, 'nam').gio, 0); assert.equal(tuNgayDuong(d, 1, 'nam').gio, 1); assert.equal(tuNgayDuong(d, 12, 'nam').gio, 6);
});

test('Ràng buộc luôn đúng với mọi giờ', () => {
  for (let nam = 1940; nam < 2030; nam += 7) for (let thang = 1; thang <= 12; thang++) for (let gio = 0; gio < 12; gio++) for (const g of ['nam', 'nu'] as const) {
    const l = lapLaSo({ gioiTinh: g, gio, am: { ngay: (nam * thang + gio) % 30 + 1, thang, nam, nhuan: false } });
    const than = l.cung[l.than].ten;
    assert.ok(['Mệnh', 'Phúc Đức', 'Quan Lộc', 'Thiên Di', 'Tài Bạch', 'Phu Thê'].includes(than)); // tr.37
    const mo = CHI[viTriSao(l, 'Hoa Cái')]; assert.ok(['Thìn', 'Tuất', 'Sửu', 'Mùi'].includes(mo));
    assert.equal(viTriSao(l, 'Thiên Hư'), viTriSao(l, 'Tuế Phá')); // tr.57
    assert.equal(l.cung.flatMap(c => c.sao).filter(s => s.hoa).length, 4);
  }
});
test('Số sao đã đối chiếu', t => t.diagnostic(`${soSao} vị trí sao`));

test('Thiên Hỉ đối cung Hồng Loan, riêng tuổi Thìn ở Tý theo tuvi.vn', () => {
  // 1984 là Giáp Tý, 1988 là Mậu Thìn
  for (const phai of [PHO_BIEN, HI_DI]) for (let i = 0; i < 12; i++) {
    const l = lapLaSo({ gioiTinh: 'nam', gio: 0, am: { ngay: 1, thang: 1, nam: 1984 + i, nhuan: false } }, phai);
    const doi = (viTriSao(l, 'Hồng Loan') + 6) % 12;
    assert.equal(viTriSao(l, 'Thiên Hỉ'), phai === PHO_BIEN && i === 4 ? C('Tý') : doi, `tuổi ${CHI[i]}`);
  }
});

test('Thế đứng của phụ tinh: có sáu sao theo tuvi.vn, bộ tính vẫn giữ thế của Địa Kiếp cho luật hạn', () => {
  const the = (ten: string) => CHI.map((_, i) => theDung(ten, i)?.[0] ?? '-').join('');
  assert.equal(the('Lộc Tồn'), 'M-MM--M-BB--');
  assert.equal(the('Thiên Mã'), '--Đ--Đ--H--H');
  assert.equal(the('Thiên Hình'), 'HHĐĐHHHHĐĐHH');
  assert.equal(the('Thiên Khốc'), 'Đ-HĐHHĐĐHĐHH');
  assert.equal(the('Thiên Hư'), 'HHHHHĐHHĐHHĐ');
  assert.equal(the('Thiên Riêu'), 'HHĐĐHHHHHĐĐH');
  assert.equal(the('Địa Kiếp'), 'HHĐHHĐHHĐHHĐ');
});

test('Văn Tinh theo can năm: tuổi Nhâm ở Dậu, theo Hi Di ở Dần', () => {
  // 1984 là Giáp Tý, cứ thêm một năm là sang can kế
  const vanTinh = (phai: Phai) => Array.from({ length: 10 }, (_, i) =>
    CHI[viTriSao(lapLaSo({ gioiTinh: 'nam', gio: 0, am: { ngay: 1, thang: 1, nam: 1984 + i, nhuan: false } }, phai), 'Văn Tinh')]).join(' ');
  assert.equal(vanTinh(PHO_BIEN), 'Tỵ Ngọ Thân Dậu Thân Dậu Hợi Tý Dậu Mão');
  assert.equal(vanTinh(HI_DI), 'Tỵ Ngọ Thân Dậu Thân Dậu Hợi Tý Dần Mão');
});

test('Lai nhân cung tuổi Tân lấy Sửu, tuổi Nhâm lấy Tý, tám tuổi còn lại chỉ có một cung', () => {
  const chi = 'Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Sửu Tý Hợi'.split(' '); // tuổi Giáp tới Quý
  for (let i = 0; i < 10; i++) for (const gio of [0, 5, 9]) {
    const l = lapLaSo({ gioiTinh: 'nam', gio, am: { ngay: 10, thang: 8, nam: 1984 + i, nhuan: false } });
    assert.equal(CHI[l.cung.findIndex(c => c.ten === laiNhanCung(l))], chi[i], `${1984 + i}`);
  }
});
