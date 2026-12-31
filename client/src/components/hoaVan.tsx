// Hoa văn trống đồng vẽ bằng công thức: chia đều quanh một tâm, góc 0 ở phía trên.

export const VONG = 2 * Math.PI;

/** Ghép n nét giống nhau thành một chuỗi, để cả vòng chỉ là một thẻ path. */
export const nhieu = (n: number, ve: (i: number) => string) => Array.from({ length: n }, (_, i) => ve(i)).join("");

const toaDo = (r: number, goc: number) => [r * Math.sin(goc), -r * Math.cos(goc)] as const;

/** Tọa độ của điểm cách tâm r, ở góc cho trước. */
export const diem = (r: number, goc: number) => toaDo(r, goc).map((v) => v.toFixed(1)).join(" ");

/** Đường tròn nhỏ có tâm nằm trên vòng bán kính r. */
export function tron(r: number, goc: number, c: number) {
  const [x, y] = toaDo(r, goc);
  return `M${(x - c).toFixed(2)} ${y.toFixed(2)}a${c} ${c} 0 1 0 ${2 * c} 0a${c} ${c} 0 1 0 ${-2 * c} 0Z`;
}

const DAC = { fill: "currentColor", stroke: "none" };

/** Vòng răng cưa n răng, chân ở bán kính r, đỉnh ở bán kính R. */
export function RangCua({ r, R, n }: { r: number; R: number; n: number }) {
  return <path {...DAC} d={nhieu(n, (i) => `M${diem(r, ((i - 0.36) * VONG) / n)}L${diem(R, (i * VONG) / n)}L${diem(r, ((i + 0.36) * VONG) / n)}Z`)} />;
}

/** Vòng tròn có chấm giữa, nối nhau bằng vạch chéo. */
export function XichTron({ r, c, n }: { r: number; c: number; n: number }) {
  const goc = (i: number) => (i * VONG) / n;
  return (
    <>
      <path d={nhieu(n, (i) => `${tron(r, goc(i), c)}M${diem(r + c * 0.95, goc(i + 0.25))}L${diem(r - c * 0.95, goc(i + 0.75))}`)} />
      <path {...DAC} d={nhieu(n, (i) => tron(r, goc(i), +(c * 0.22).toFixed(2)))} />
    </>
  );
}

/** Vòng n chấm đặc. */
export function VongCham({ r, c, n }: { r: number; c: number; n: number }) {
  return <path {...DAC} d={nhieu(n, (i) => tron(r, (i * VONG) / n, c))} />;
}

/** Mặt trống thu gọn: mặt trời 14 cánh và các vòng hoa văn. Dùng trong khung viewBox -200 -200 400 400. */
export function MatTrong() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.1">
      <path {...DAC} d={nhieu(14, (i) => `M${diem(20, ((i - 0.5) * VONG) / 14)}L${diem(66, (i * VONG) / 14)}L${diem(20, ((i + 0.5) * VONG) / 14)}Z`)} />
      <circle r="21" fill="currentColor" />
      {[74, 78, 102, 119, 150, 165, 187, 197].map((r) => <circle key={r} r={r} />)}
      <XichTron r={90} c={6} n={28} />
      <RangCua r={106} R={115} n={60} />
      <RangCua r={153} R={161} n={90} />
      <XichTron r={176} c={6} n={56} />
    </g>
  );
}
