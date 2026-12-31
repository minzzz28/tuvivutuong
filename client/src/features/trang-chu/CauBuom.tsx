const TRAI = [
  [3, "M14 74C70 56 104 92 160 76C204 63 226 40 208 22C196 11 176 18 178 32C180 42 193 43 197 34"],
  [2.2, "M52 108C104 94 138 122 192 108C222 100 246 92 270 94"],
  [3, "M4 142C58 128 98 158 150 142C186 130 210 134 206 152C203 165 185 165 184 153C184 146 191 144 195 148"],
  [1.6, "M92 50C122 42 140 56 164 50"],
  [1.6, "M40 170C74 162 100 174 132 166"],
] as const;
const PHAI = [
  [2.6, "M424 46C470 30 508 60 556 42C590 28 602 6 584 -4C570 -11 555 0 560 12C564 20 575 18 577 10"],
  [3, "M446 96C500 80 540 112 596 94C634 81 652 96 641 112C632 124 615 116 619 104C622 98 629 98 631 103"],
  [1.8, "M462 134C504 124 536 144 580 132"],
] as const;

/** Thuyền buồm trong gió và câu nói của trang chủ. */
export function CauBuom() {
  return (
    <div className="cau-buom">
      <svg viewBox="0 0 680 220" aria-hidden="true" className="h-auto w-[112%] max-w-none overflow-visible md:w-[min(660px,100%)]">
        <defs>
          <linearGradient id="gio" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="680" y2="0">
            <stop stopColor="#fff3d6" stopOpacity="0" />
            <stop offset=".16" stopColor="#fff3d6" stopOpacity=".75" />
            <stop offset="1" stopColor="#fff3d6" />
          </linearGradient>
        </defs>
        <Gio net={TRAI} />
        <Thuyen />
        <Gio net={PHAI} tre={0.7} />
      </svg>
      <p>
        <span>Dù không thể thay&nbsp;đổi hướng gió,</span> <span>nhưng chúng ta có thể điều chỉnh cánh buồm</span>
      </p>
    </div>
  );
}

/** Các luồng gió, nét này hiện sau nét kia. pathLength=1 để mọi nét vẽ dần cùng một nhịp. */
function Gio({ net, tre = 0 }: { net: readonly (readonly [day: number, ve: string])[]; tre?: number }) {
  return (
    <g className="gio" fill="none" stroke="url(#gio)" strokeLinecap="round">
      {net.map(([day, ve], i) => <path key={ve} pathLength={1} strokeWidth={day} d={ve} style={{ animationDelay: `${tre + i * 0.4}s` }} />)}
    </g>
  );
}

function Thuyen() {
  return (
    <svg className="thuyen" x="215" y="22" width="250" height="193" viewBox="0 0 220 170" stroke="#f0d9a8">
      <g fill="#b98f4e" fillOpacity=".34" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M112 8C146 22 168 62 170 116L114 122C122 84 122 44 112 8Z" />
        <path d="M96 26C74 46 58 80 54 116L98 122C102 88 102 56 96 26Z" />
        <path d="M180 58C194 74 201 94 202 116L176 119C182 98 183 78 180 58Z" />
      </g>
      <g fill="none">
        <path strokeOpacity=".85" d="M117 38C134 40 146 44 154 52M120 66C140 66 154 70 164 78M118 95C140 93 158 95 169 101M99 52C88 54 80 58 74 66M101 78C86 79 74 83 65 91M100 101C82 101 68 104 57 109" />
        <path strokeWidth="2" d="M112 4V130M97 20V130M179 52V126" />
      </g>
      <path fill="#14203c" strokeWidth="1.6" d="M26 124C70 134 150 134 208 120C202 140 190 152 172 154H66C46 152 34 142 26 124Z" />
      <path fill="none" strokeOpacity=".5" d="M40 137C90 144 150 143 197 134" />
      <path strokeLinecap="round" strokeOpacity=".6" d="M4 160H60M84 164H176M192 158H216M34 168H70" />
    </svg>
  );
}
