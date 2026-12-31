// Đổi lịch dương <-> âm Việt Nam. Tính điểm sóc và trung khí theo công thức thiên văn (Meeus).
// Múi giờ quyết định ngày sóc, nên lịch Việt Nam (UTC+7) có năm lệch lịch Trung Quốc (UTC+8).

export interface NgayDuong { ngay: number; thang: number; nam: number }
export interface NgayAm { ngay: number; thang: number; nam: number; nhuan: boolean }

const RAD = Math.PI / 180;
const sin = (d: number) => Math.sin(d * RAD);

/** Số ngày Julius (nguyên) của một ngày dương lịch. */
export function soNgay({ ngay, thang, nam }: NgayDuong): number {
  const a = Math.floor((14 - thang) / 12);
  const y = nam + 4800 - a, m = thang + 12 * a - 3;
  return ngay + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

export function tuSoNgay(jd: number): NgayDuong {
  const a = jd + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor((146097 * b) / 4);
  const d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor((1461 * d) / 4), m = Math.floor((5 * e + 2) / 153);
  return { ngay: e - Math.floor((153 * m + 2) / 5) + 1, thang: m + 3 - 12 * Math.floor(m / 10), nam: 100 * b + d - 4800 + Math.floor(m / 10) };
}

/** Chênh lệch giờ thiên văn và giờ UT, tính bằng ngày. */
function deltaT(nam: number): number {
  const t = nam - 2000;
  let s: number;
  if (nam < 1920) s = -2.79 + 1.494119 * (nam - 1900) - 0.0598939 * (nam - 1900) ** 2 + 0.0061966 * (nam - 1900) ** 3 - 0.000197 * (nam - 1900) ** 4;
  else if (nam < 1941) s = 21.2 + 0.84493 * (nam - 1920) - 0.0761 * (nam - 1920) ** 2 + 0.0020936 * (nam - 1920) ** 3;
  else if (nam < 1961) s = 29.07 + 0.407 * (nam - 1950) - (nam - 1950) ** 2 / 233 + (nam - 1950) ** 3 / 2547;
  else if (nam < 1986) s = 45.45 + 1.067 * (nam - 1975) - (nam - 1975) ** 2 / 260 - (nam - 1975) ** 3 / 718;
  else if (nam < 2005) s = 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 0.0017275 * t ** 3 + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5;
  else s = 62.92 + 0.32217 * t + 0.005589 * t ** 2;
  return s / 86400;
}

/** Thời điểm sóc thứ k kể từ tháng 1/2000, theo ngày Julius giờ UT. */
function soc(k: number): number {
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T * T;
  const N = 201.5643 + 385.81693528 * k + 0.0107582 * T * T;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T * T;
  const O = 124.7746 - 1.56375588 * k + 0.0020672 * T * T;
  const jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T
    - 0.4072 * sin(N) + 0.17241 * E * sin(M) + 0.01608 * sin(2 * N) + 0.01039 * sin(2 * F)
    + 0.00739 * E * sin(N - M) - 0.00514 * E * sin(N + M) + 0.00208 * E * E * sin(2 * M)
    - 0.00111 * sin(N - 2 * F) - 0.00057 * sin(N + 2 * F) + 0.00056 * E * sin(2 * N + M)
    - 0.00042 * sin(3 * N) + 0.00042 * E * sin(M + 2 * F) + 0.00038 * E * sin(M - 2 * F)
    - 0.00024 * E * sin(2 * N - M) - 0.00017 * sin(O) - 0.00007 * sin(N + 2 * M)
    + 0.00004 * sin(2 * N - 2 * F) + 0.00004 * sin(3 * M) + 0.00003 * sin(N + M - 2 * F)
    + 0.00003 * sin(2 * N + 2 * F) - 0.00003 * sin(N + M + 2 * F) + 0.00003 * sin(N - M + 2 * F)
    - 0.00002 * sin(N - M - 2 * F) - 0.00002 * sin(3 * N + M) + 0.00002 * sin(4 * N)
    + 0.000325 * sin(299.77 + 0.107408 * k - 0.009173 * T * T) + 0.000165 * sin(251.88 + 0.016321 * k)
    + 0.000164 * sin(251.83 + 26.651886 * k) + 0.000126 * sin(349.42 + 36.412478 * k)
    + 0.00011 * sin(84.66 + 18.206239 * k) + 0.000062 * sin(141.74 + 53.303771 * k);
  return jde - deltaT(2000 + k / 12.3685);
}

/**
 * Hai lần trăng non lúc 23h59 giờ Việt Nam, cách nửa đêm chưa tới 30 giây, sát hơn mức chắc chắn của công thức.
 * tuvi.vn cho tháng âm bắt đầu ngày hôm sau, dự án theo cách đó.
 */
const SOC_SAT_NUA_DEM = [{ ngay: 20, thang: 6, nam: 1944 }, { ngay: 7, thang: 7, nam: 1967 }].map(soNgay);

function ngaySoc(k: number, mui: number): number {
  const jd = Math.floor(soc(k) + 0.5 + mui / 24);
  return mui === 7 && SOC_SAT_NUA_DEM.includes(jd) ? jd + 1 : jd;
}

/** Kinh độ biểu kiến của mặt trời lúc 0h địa phương ngày jd, đổi ra số trung khí 0..11. */
function trungKhi(jd: number, mui: number): number {
  const T = (jd - 0.5 - mui / 24 - 2451545) / 36525;
  const L = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const C = (1.914602 - 0.004817 * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  const lam = L + C - 0.00569 - 0.00478 * sin(125.04 - 1934.136 * T);
  return Math.floor((((lam % 360) + 360) % 360) / 30);
}

/** Chỉ số sóc bắt đầu tháng 11 âm (tháng chứa Đông chí) của năm dương nam. */
function socThang11(nam: number, mui: number): number {
  const cuoi = soNgay({ ngay: 31, thang: 12, nam });
  let k = Math.floor((cuoi - 2451550.1) / 29.530588861) + 1;
  while (ngaySoc(k, mui) > cuoi) k--;
  if (trungKhi(ngaySoc(k, mui), mui) >= 9) k--; // Đông chí đã qua trước ngày sóc
  return k;
}

/** Các tháng âm từ tháng 11 năm trước tới hết tháng 10, có đánh dấu nhuận. */
function thangTrongNam(namAm: number, mui: number) {
  const a = socThang11(namAm - 1, mui), b = socThang11(namAm, mui);
  const dai = b - a;
  let nhuan = -1;
  if (dai === 13) {
    for (let i = 1; i < 13; i++) {
      if (trungKhi(ngaySoc(a + i, mui), mui) === trungKhi(ngaySoc(a + i + 1, mui), mui)) { nhuan = i; break; }
    }
  }
  const ds: { thang: number; nhuan: boolean; dau: number; nam: number }[] = [];
  let t = 11;
  for (let i = 0; i < dai; i++) {
    if (i > 0 && i !== nhuan) t = (t % 12) + 1;
    ds.push({ thang: t, nhuan: i === nhuan, dau: ngaySoc(a + i, mui), nam: t >= 11 && i < 3 ? namAm - 1 : namAm });
  }
  return ds;
}

export function duongSangAm(d: NgayDuong, mui = 7): NgayAm {
  const jd = soNgay(d);
  for (const n of [d.nam + 1, d.nam, d.nam - 1]) {
    const ds = thangTrongNam(n, mui);
    if (jd < ds[0].dau) continue;
    const th = ds.filter(x => x.dau <= jd).at(-1)!;
    return { ngay: jd - th.dau + 1, thang: th.thang, nam: th.nam, nhuan: th.nhuan };
  }
  throw new Error('Ngày ngoài phạm vi tính');
}

export function amSangDuong(a: NgayAm, mui = 7): NgayDuong {
  for (const n of [a.nam, a.nam + 1]) {
    const ds = thangTrongNam(n, mui);
    const i = ds.findIndex(x => x.nam === a.nam && x.thang === a.thang && x.nhuan === a.nhuan);
    if (i < 0) continue;
    const het = i + 1 < ds.length ? ds[i + 1].dau : thangTrongNam(n + 1, mui)[0].dau;
    if (a.ngay < 1 || a.ngay > het - ds[i].dau) throw new Error(`Tháng này chỉ có ${het - ds[i].dau} ngày`);
    return tuSoNgay(ds[i].dau + a.ngay - 1);
  }
  throw new Error(a.nhuan ? `Năm ${a.nam} không nhuận tháng ${a.thang}` : 'Không tìm thấy tháng này');
}

/** Tháng nhuận của năm âm, hoặc 0. */
export function thangNhuan(nam: number, mui = 7): number {
  for (const n of [nam, nam + 1]) {
    const t = thangTrongNam(n, mui).find(x => x.nhuan && x.nam === nam);
    if (t) return t.thang;
  }
  return 0;
}
