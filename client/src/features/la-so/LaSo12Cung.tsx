"use client";

import { useState } from "react";
import type { LaSoHienThi } from "@tuvivutuong/shared";
import { OCung } from "./OCung";
import { TenSao } from "./TenSao";

// Vị trí trên lưới 4x4 (hàng / cột) theo thứ tự Tý, Sửu ... Hợi
const VI_TRI = ["4/3", "4/2", "4/1", "3/1", "2/1", "1/1", "1/2", "1/3", "1/4", "2/4", "3/4", "4/4"];

export function LaSo12Cung({ laSo, hoTen }: { laSo: LaSoHienThi; hoTen: string }) {
  const [chon, setChon] = useState(() => laSo.cung.findIndex((c) => c.laMenh));
  const cung = laSo.cung[chon];
  const thongTin = [
    ...(hoTen ? [["Họ và tên", hoTen]] : []),
    ["Dương lịch", laSo.ngayDuong],
    ["Âm lịch", laSo.ngayAm],
    ["Giờ sinh", laSo.gioSinh],
    ["Tuổi", `${laSo.canChiNam}, ${laSo.amDuong}`],
    ["Bản mệnh", laSo.banMenh],
    ["Cục", laSo.cuc],
    ["Chủ mệnh", laSo.chuMenh],
    ["Chủ thân", laSo.chuThan],
  ];
  const sao = (cot: "giua" | "trai" | "phai") => cung.sao.filter((s) => s.cot === cot).map((s) => <TenSao key={s.ten} sao={s} />);

  return (
    <section aria-label="Lá số 12 cung">
      {laSo.luuY.length > 0 && (
        <ul className="mb-3 rounded border border-vang bg-giay px-3 py-2 text-muc">
          {laSo.luuY.map((x) => <li key={x}>{x}</li>)}
        </ul>
      )}
      <div className="grid grid-cols-4 gap-px border border-black bg-black text-muc outline-2 outline-vang">
        {laSo.cung.map((c) => (
          <div key={c.viTri} className="min-w-0" style={{ gridArea: VI_TRI[c.viTri] }}>
            <OCung cung={c} dangChon={c.viTri === chon} onChon={() => setChon(c.viTri)} />
          </div>
        ))}
        <div className="flex min-w-0 flex-col justify-center bg-giay p-2 sm:p-6" style={{ gridArea: "2/2/4/4" }}>
          <h2 className="mb-2 text-center font-serif text-lg font-bold text-son sm:mb-4 sm:text-3xl">Lá số tử vi</h2>
          <dl className="mx-auto grid gap-x-4 text-xs sm:grid-cols-[auto_1fr] sm:gap-y-1 sm:text-base">
            {thongTin.map(([ten, giaTri]) => (
              <div key={ten} className="sm:contents">
                <dt className="font-semibold text-mo">{ten}</dt>
                <dd className="mb-0.5 min-w-0 wrap-anywhere sm:mb-0">{giaTri}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-3 text-sm text-kem/80">M: Miếu, V: Vượng, Đ: Đắc, B: Bình, H: Hãm. Số ở góc phải mỗi ô là tuổi bắt đầu đại vận.</p>

      <div aria-live="polite" className="mt-5 rounded border-2 border-vang bg-giay p-4 text-muc">
        <h3 className="text-lg font-bold">Cung {cung.ten} tại {cung.chi}</h3>
        <div className="mt-1 font-bold">{sao("giua")}</div>
        {!cung.sao.some((s) => s.cot === "giua") && <p>Không có chính tinh.</p>}
        <div className="mt-2 grid max-w-xl grid-cols-2 gap-x-4">
          <div>{sao("trai")}</div>
          <div>{sao("phai")}</div>
        </div>
      </div>
    </section>
  );
}
