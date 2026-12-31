import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHI, canChiNam, lapLaSo, tuNgayDuong } from '../../src/modules/la-so/engine/an-sao.ts';
import { theGhi } from '../../src/modules/la-so/engine/hien-thi.ts';
import { TRANG_MAU } from './trang-mau.ts';

const CHU = { Miếu: 'M', Vượng: 'V', Đắc: 'Đ', Bình: 'B', Hãm: 'H' };
for (const m of TRANG_MAU) test(`Lá số tuvi.vn tuổi ${m.canChi}, sinh ${m.duong.join('/')} lúc ${m.gio}h${m.phut}`, t => {
  const [ngay, thang, nam] = m.duong, vao = tuNgayDuong({ ngay, thang, nam }, m.gio, m.gioi), l = lapLaSo(vao);
  assert.deepEqual([vao.am.ngay, vao.am.thang, vao.am.nam], m.am); assert.equal(canChiNam(vao.am.nam), m.canChi); assert.equal(l.cuc.ten, m.cuc);
  assert.equal(l.cung.filter(c => c.tuan).map(c => CHI[c.chi]).join(' '), m.tuan); assert.equal(l.cung.filter(c => c.triet).map(c => CHI[c.chi]).join(' '), m.triet);
  let n = 0;
  for (const [chi, [ten, dv, ts, sao]] of Object.entries(m.o)) {
    const c = l.cung[CHI.indexOf(chi as never)];
    assert.deepEqual([c.ten, c.daiVan, c.sao.find(s => s.nhom === 'truongSinh')!.ten], [ten, dv, ts], chi);
    const may = c.sao.filter(s => s.nhom !== 'truongSinh').flatMap(s => {
      const the = theGhi(s, c.chi);
      return [the ? `${s.ten} ${CHU[the]}` : s.ten, ...(s.hoa ? [`Hóa ${s.hoa}`] : [])];
    });
    assert.deepEqual(may.sort(), sao.split(', ').sort(), chi); // đủ sao và không thừa sao nào
    n += may.length;
  }
  t.diagnostic(`${n} sao`);
});
