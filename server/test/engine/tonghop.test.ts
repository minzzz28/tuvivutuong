import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHI, canChiNam, lapLaSo, viTriSao, type LaSo } from '../../src/modules/la-so/engine/an-sao.ts';
import { daiVan, luuDaiVan, tieuVan, tuoiTa } from '../../src/modules/la-so/engine/van-han.ts';
import { cungKimSa, dauHieuLucBe } from '../../src/modules/la-so/engine/gio-con.ts';
import { TONG_HOP, type MauTH } from './tonghop-mau.ts';

const la = (m: MauTH, thang = m.am[1], ngay = m.am[0], gio = m.gio, gioiTinh = m.gioi) => lapLaSo({ gioiTinh, gio, am: { ngay, thang, nam: m.am[2], nhuan: false } });
function lech(m: MauTH, l: LaSo) {
  let n = 0; const ds: string[] = [], so = (ten: string, may: unknown, sach: unknown) => { n++; if (may !== sach) ds.push(`${ten}: sách ${sach}, máy ${may}`); };
  so('cục', l.cuc.so, m.cuc); so('mệnh', l.napAm, m.napAm); so('Thân', CHI[l.than], m.than);
  for (const [chi, [ten, dv, sao]] of Object.entries(m.o)) {
    const c = l.cung[CHI.indexOf(chi as never)]; so(`cung ${chi}`, c.ten, ten); if (dv) so(`đại vận ${chi}`, c.daiVan, dv);
    for (const x of sao.split(', ')) {
      const [, s, t] = x.match(/^(.*?)(?: ([MVDBH]))?$/u)!;
      so(s, CHI[s.startsWith('Hóa ') ? l.cung.findIndex(q => q.sao.some(y => y.hoa === s.slice(4))) : viTriSao(l, s)], chi);
      if (t) so(`thế ${s}`, c.sao.find(y => y.ten === s)?.the?.replace('Đ', 'D')[0], t);
    }
  }
  return { n, ds };
}
for (const m of TONG_HOP) {
  test(`Lá số mẫu ${m.ten}`, t => { const r = lech(m, la(m)); t.diagnostic(`${r.n} mục`); assert.equal(canChiNam(m.am[2]), m.canChi); assert.deepEqual(r.ds, []); });
  test(`Dò ngược cả năm: chỉ một ngày giờ khớp hết ${m.ten}`, () => {
    const hop: string[] = [];
    for (let th = 1; th <= 12; th++) for (let d = 1; d <= 30; d++) for (let g = 0; g < 12; g++) for (const gt of ['nam', 'nu'] as const) if (!lech(m, la(m, th, d, g, gt)).ds.length) hop.push(`${d}/${th} ${CHI[g]} ${gt}`);
    assert.deepEqual(hop, [`${m.am[0]}/${m.am[1]} ${CHI[m.gio]} ${m.gioi}`]);
  });
}
test('Vận năm Hợi 43 tuổi (tr.405): tiểu hạn ở Quan Lộc, lưu đại hạn ở Tử Tức', () => {
  const l = la(TONG_HOP[1]), t = tuoiTa(l, 1971);
  assert.equal(t, 43); assert.equal(l.cung[tieuVan(l, 1971)].ten, 'Quan Lộc'); assert.equal(l.cung[luuDaiVan(l, t)!].ten, 'Tử Tức'); assert.equal(l.cung[daiVan(l, t)!.cung].ten, 'Tử Tức');
});
test('Giờ có dấu hiệu lúc bé (tr.268-270, 410-411)', () => {
  const v = (thang: number, ngay: number, gio: number, gioiTinh: 'nam' | 'nu' = 'nam', nam = 1966) => ({ gioiTinh, gio, am: { ngay, thang, nam, nhuan: false } });
  assert.equal(CHI[cungKimSa(v(3, 21, 0))], 'Tuất'); assert.ok(dauHieuLucBe(v(3, 21, 0)).includes('khoNuoi')); assert.ok(dauHieuLucBe(v(3, 21, 0, 'nu')).includes('khoNuoiNhe'));
  assert.ok(dauHieuLucBe(v(11, 5, 3)).includes('khocDem')); assert.ok(dauHieuLucBe(v(5, 5, 7)).includes('khocDai')); assert.ok(dauHieuLucBe(v(8, 5, 6)).includes('giatMinh'));
});
