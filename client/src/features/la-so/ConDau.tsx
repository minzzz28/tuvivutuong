import { diem, nhieu, RangCua, VONG } from "@/components/hoaVan";

const NGOI_SAO = nhieu(8, (i) => `M${diem(4, ((i - 0.5) * VONG) / 8)}L${diem(14, (i * VONG) / 8)}L${diem(4, ((i + 0.5) * VONG) / 8)}Z`);

/** Con dấu âm dương gắn ở mép trên khung form. */
export function ConDau() {
  return (
    <svg className="con-dau" viewBox="-60 -60 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="con-dau-vang" x1="0" y1="0" x2=".7" y2="1">
          <stop stopColor="#f6e2b6" />
          <stop offset="1" stopColor="#bd9150" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor">
        <circle r="58" fill="#101c3c" strokeWidth="1.4" />
        <RangCua r={47} R={54} n={40} />
        <circle r="45" />
      </g>
      <g transform="scale(.66)">
        <circle r="59" fill="#0d1835" />
        <path fill="url(#con-dau-vang)" fillRule="evenodd" d="M0 -56A56 56 0 0 0 0 56A28 28 0 0 0 0 0A28 28 0 0 1 0 -56ZM0 18.5A9.5 9.5 0 1 0 0 37.5A9.5 9.5 0 1 0 0 18.5Z" />
        <path fill="none" stroke="url(#con-dau-vang)" strokeWidth="1.2" strokeOpacity=".75" d="M0 -56A56 56 0 0 1 0 56" />
        <g transform="translate(0 -28)" fill="#f1d9a6"><path d={NGOI_SAO} /><circle r="4.6" /></g>
      </g>
    </svg>
  );
}

/** Dải vòng tròn trống đồng dưới tên trang, hai bên có nét vàng mờ dần. */
export function DaiHoaVan() {
  return (
    <svg className="mx-auto mt-2.5 mb-1 h-4 w-[230px] text-vang md:w-[300px]" viewBox="0 0 300 16" aria-hidden="true">
      <defs>
        <linearGradient id="dai-hoa-van">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      {[124, 137, 150, 163, 176].map((x) => (
        <g key={x}>
          <circle cx={x} cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx={x} cy="8" r="1.4" fill="currentColor" />
        </g>
      ))}
      <path fill="url(#dai-hoa-van)" d="M0 7.4H112V8.6H0Z" />
      <path fill="url(#dai-hoa-van)" transform="matrix(-1 0 0 1 300 0)" d="M0 7.4H112V8.6H0Z" />
    </svg>
  );
}
