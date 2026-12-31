import { memo } from "react";
import { diem, nhieu, VongCham, VONG, XichTron } from "@/components/hoaVan";
import { CHI } from "./gioSinh";

const MOT_CHI = VONG / 12, MOT_TIA = VONG / 14;
const DAC = { fill: "currentColor", stroke: "none" };

/** Ô hình quạt của một chi, giữa hai bán kính r và R. */
function quat(i: number, r: number, R: number) {
  const a = (i - 0.5) * MOT_CHI + 0.012, b = (i + 0.5) * MOT_CHI - 0.012;
  return `M${diem(r, a)}A${r} ${r} 0 0 1 ${diem(r, b)}L${diem(R, b)}A${R} ${R} 0 0 0 ${diem(R, a)}Z`;
}

/** Nét giữa hai tia mặt trời: hai chữ V lồng nhau và bốn vạch ngang. */
function giuaTia(i: number) {
  const m = (i + 0.5) * MOT_TIA, h = MOT_TIA / 2;
  return `M${diem(110, m - h * 0.94)}L${diem(68, m)}L${diem(110, m + h * 0.94)}M${diem(107, m - h * 0.62)}L${diem(80, m)}L${diem(107, m + h * 0.62)}`
    + nhieu(4, (k) => `M${diem(108 - k * 5, m - h * (0.44 - k * 0.1))}L${diem(108 - k * 5, m + h * (0.44 - k * 0.1))}`);
}

interface Props {
  /** Chi của giờ sinh đang chọn, 0 = Tý. */
  chiSang: number | null;
  dangCho: boolean;
}

/** Trống đồng mờ phía sau form. Họa tiết tự vẽ, lấy cảm hứng từ trống đồng Đông Sơn. */
export function TrongDong({ chiSang, dangCho }: Props) {
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden="true" className={`trong-dong ${dangCho ? "dang-an-sao" : ""}`}>
      <circle r="236" fill="#101c3c" fillOpacity=".72" />
      <g fill="none" stroke="currentColor">
        <DanChim />
        {CHI.map((ten, i) => (
          <g key={ten} className={`o-chi ${i === chiSang ? "o-chi-sang" : ""}`}>
            <path d={quat(i, 177, 211)} />
            <text transform={`rotate(${i * 30}) translate(0 -188)`}>{ten}</text>
          </g>
        ))}
        <VongTrong />
      </g>
    </svg>
  );
}

// Hai phần dưới không đổi, memo để chọn giờ sinh không phải dựng lại

const DanChim = memo(function DanChim() {
  return (
    <>
      <defs>
        <g id="chim">
          <path {...DAC} fillRule="evenodd" d="M-66 5L-25 -8L-20 3ZM-19 -9A7 7 0 1 1 -19 5A7 7 0 1 1 -19 -9ZM-19 -4.2A2.2 2.2 0 1 0 -19 .2A2.2 2.2 0 1 0 -19 -4.2ZM-17 -9C-8 -19 3 -21 15 -17L-3 -11ZM-13 -5C-2 -8 6 -6 13 -4V5C3 5 -7 4 -13 3ZM-3 -5L0 -29L5 -24L9 -30L14 -4ZM-3 4L-1 27L4 22L9 28L13 4Z" />
          <path strokeWidth="2" d="M15 -4L54 -12L56 9L15 5M15 -6L44 -29M17 -6L52 -21" />
          <path strokeWidth="2.6" d="M24 4L28 -5M31 5L36 -7M39 6L44 -8M47 7L52 -9" />
        </g>
      </defs>
      <g className="quay">
        {CHI.map((ten, i) => <use key={ten} href="#chim" transform={`rotate(${i * 30 + 15}) translate(0 -264) scale(.94)`} />)}
      </g>
    </>
  );
});

const VongTrong = memo(function VongTrong() {
  return (
    <>
      <circle r="234" strokeWidth="1.4" />
      <XichTron r={224} c={6.2} n={104} />
      <circle r="214" />
      <circle r="174" />
      <g className="quay-nguoc">
        <VongCham r={167} c={2} n={84} />
        {[160, 142, 124].map((r) => <circle key={r} r={r} strokeWidth=".8" />)}
        <XichTron r={151} c={6} n={70} />
        <path strokeWidth="2" d={nhieu(64, (i) => `M${diem(128, (i * VONG) / 64)}L${diem(138, ((i + 0.62) * VONG) / 64)}`)} />
        <VongCham r={118} c={1.7} n={66} />
        <circle r="112" strokeWidth="1.2" />
        <path strokeWidth="1.1" d={nhieu(14, giuaTia)} />
      </g>
    </>
  );
});
