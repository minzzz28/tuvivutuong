import Image from "next/image";
import logo from "@/assets/logo.webp";
import { diem, nhieu, RangCua, VONG } from "@/components/hoaVan";
import { CHI } from "@/features/la-so/gioSinh";

const CUNG_NGOAI = [[0.35, 1.9], [3.3, 5.2]];

/** Tranh logo nằm giữa vòng chim trống đồng và vòng 12 chi. */
export function ThienBan() {
  return (
    <div className="thien-ban">
      <svg viewBox="-300 -300 600 600" aria-hidden="true" className="absolute inset-0 size-full overflow-visible text-vang">
        <defs>
          <radialGradient id="thien-ban-toi">
            <stop offset=".55" stopColor="#0c1530" stopOpacity="0" />
            <stop offset=".7" stopColor="#0c1530" stopOpacity=".62" />
            <stop offset=".93" stopColor="#0c1530" stopOpacity=".4" />
            <stop offset="1" stopColor="#0c1530" stopOpacity="0" />
          </radialGradient>
          <g id="chim-nho">
            <path fill="currentColor" stroke="none" d="M-30 2L-9 -1.5C-7 -5 -3 -6 0 -4L16 -13L9 -2C15 0 21 0 32 -4L27 1.5L33 6C20 6 8 6 -2 3.5C-5 3 -8 1.5 -9 .8Z" />
            <path d="M-5 -5C1 -10 7 -11 12 -10" />
          </g>
        </defs>
        <circle r="296" fill="url(#thien-ban-toi)" />
        <g fill="none" stroke="currentColor">
          <g className="quay">
            {[204, 214, 240].map((r) => <circle key={r} r={r} strokeWidth=".8" />)}
            <RangCua r={206} R={212} n={84} />
            {Array.from({ length: 9 }, (_, i) => <use key={i} href="#chim-nho" transform={`rotate(${i * 40}) translate(0 -227) scale(.86)`} />)}
          </g>
          <circle r="272" />
          <path strokeOpacity=".7" d={nhieu(12, (i) => `M${diem(240, ((i + 0.5) * VONG) / 12)}L${diem(272, ((i + 0.5) * VONG) / 12)}`)} />
          <path strokeOpacity=".8" d={nhieu(72, (i) => (i % 6 === 3 ? "" : `M${diem(272, (i * VONG) / 72)}L${diem(276, (i * VONG) / 72)}`))} />
          <g className="fill-vang-sang font-chu text-base font-semibold" stroke="none" textAnchor="middle">
            {CHI.map((ten, i) => <text key={ten} transform={`rotate(${i * 30}) translate(0 -251)`}>{ten}</text>)}
          </g>
          <g className="quay-nguoc">
            <path strokeOpacity=".8" d={CUNG_NGOAI.map(([a, b]) => `M${diem(292, a)}A292 292 0 0 1 ${diem(292, b)}`).join("")} />
            {CUNG_NGOAI.flat().map((a) => {
              const [x, y] = diem(292, a).split(" ");
              return <circle key={a} cx={x} cy={y} r="3" fill="currentColor" />;
            })}
          </g>
        </g>
      </svg>
      <Image src={logo} alt="Rồng, phượng và vòng thái cực trên trời đêm" sizes="(max-width: 767px) 231px, 396px" preload className="absolute inset-[17%] size-[66%]" />
    </div>
  );
}
