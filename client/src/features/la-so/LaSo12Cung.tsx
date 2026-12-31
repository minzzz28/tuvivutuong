"use client";

import { useState } from "react";
import type { LaSoHienThi } from "@tuvivutuong/shared";
import { LuaChon } from "@/components/LuaChon";
import { MatTrong } from "@/components/hoaVan";
import { ChiTietCung } from "./ChiTietCung";
import { OCung } from "./OCung";
import { MAU_HANH } from "./TenSao";
import { VI_TRI } from "./viTriCung";

// Tuần, Triệt nằm trên vạch chung của hai cung liền nhau. Khóa là cung chẵn của cặp, giá trị là ô mang nhãn và chỗ đặt.
const VACH: Record<number, [o: number, cho: string]> = {
  0: [1, "left-full top-0"],
  2: [3, "left-1/2 top-full"],
  4: [5, "left-1/2 top-full"],
  6: [6, "left-full top-full"],
  8: [8, "left-1/2 top-full"],
  10: [10, "left-1/2 top-full"],
};

interface Props {
  laSo: LaSoHienThi;
  hoTen: string;
}

export function LaSo12Cung({ laSo, hoTen }: Props) {
  const [chon, setChon] = useState(() => laSo.cung.findIndex((c) => c.laMenh));
  const [gon, setGon] = useState(false);
  const [nenGiay, setNenGiay] = useState(false);

  function nhanTuanTriet(viTri: number) {
    return Object.entries(VACH).map(([k, [o, cho]]) => {
      const a = laSo.cung[Number(k)], b = laSo.cung[Number(k) + 1];
      const nhan = [a.tuan && b.tuan && "Tuần", a.triet && b.triet && "Triệt"].filter(Boolean).join(", ");
      if (o !== viTri || !nhan) return null;
      return <span key={k} className={`tuan-triet ${cho}`}>{nhan}</span>;
    });
  }

  return (
    <section aria-label="Lá số 12 cung" className="min-w-0">
      {laSo.luuY.length > 0 && (
        <ul className="mb-4 rounded-lg border border-ke-ro bg-[rgb(13_22_46/.7)] px-4 py-3">
          {laSo.luuY.map((x) => <li key={x}>{x}</li>)}
        </ul>
      )}
      <div className="mb-5 flex flex-wrap gap-2.5">
        {/* Màn hình hẹp vốn chỉ hiện chính tinh */}
        <div className="max-md:hidden"><LuaChon nhan="Số sao hiện trên lá số" muc={["Đủ sao", "Chỉ chính tinh"]} thuHai={gon} onDoi={setGon} /></div>
        <LuaChon nhan="Nền lá số" muc={["Nền tối", "Nền giấy"]} thuHai={nenGiay} onDoi={setNenGiay} />
      </div>

      <div className="grid items-start gap-[26px] min-[1260px]:grid-cols-[minmax(0,1fr)_276px] min-[1440px]:grid-cols-[minmax(0,1fr)_316px]">
        <div className={`khung-la-so ${nenGiay ? "nen-giay" : ""}`}>
          <div className={`la-so ${gon ? "la-so-gon" : ""}`}>
            {laSo.cung.map((c) => (
              <div key={c.viTri} className="relative flex min-w-0" style={{ gridArea: VI_TRI[c.viTri] }}>
                <OCung cung={c} dangChon={c.viTri === chon} onChon={() => setChon(c.viTri)} />
                {nhanTuanTriet(c.viTri)}
              </div>
            ))}
            <div className="o-giua">
              <svg viewBox="-200 -200 400 400" aria-hidden="true" className="absolute inset-[6%] size-[88%] text-vang opacity-13"><MatTrong /></svg>
              <h2 className="tua chu-noi relative text-xl text-vang-sang md:text-4xl">Lá số tử vi</h2>
              <ThongTin laSo={laSo} hoTen={hoTen} />
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-2 pt-2.5 pb-1 text-sm text-o-mo">
            <span>M: Miếu, V: Vượng, Đ: Đắc, B: Bình hòa, H: Hãm</span>
            <span className="flex gap-3.5">
              {(["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"] as const).map((h) => (
                <span key={h} className="flex items-center gap-1.5"><i className={`size-2.5 rounded-full bg-current ${MAU_HANH[h]}`} />{h}</span>
              ))}
            </span>
          </div>
        </div>
        <ChiTietCung cung={laSo.cung[chon]} />
      </div>
    </section>
  );
}

/** Ngày giờ sinh, mệnh, cục... ở ô giữa lá số. */
function ThongTin({ laSo, hoTen }: { laSo: LaSoHienThi; hoTen: string }) {
  const duong = laSo.ngayDuong.split("/"), am = laSo.ngayAm.split(" ")[0].split("/");
  const nhuan = laSo.ngayAm.includes("nhuận") ? " nhuận" : "";
  const dong: [ten: string, giaTri: string, canChi?: string][] = [
    ...(hoTen ? [["Họ tên", hoTen] as [string, string]] : []),
    ["Năm", duong[2], laSo.canChiNam],
    ["Tháng", `${duong[1]} (${am[1]} âm${nhuan})`, laSo.canChiThang],
    ["Ngày", `${duong[0]} (${am[0]} âm)`, laSo.canChiNgay],
    ["Giờ", laSo.gioSinh.split(",")[0], laSo.canChiGio],
    ["Âm dương", laSo.amDuong],
    ["Bản mệnh", laSo.banMenh],
    ["Cục", `${laSo.cuc}, ${laSo.quanHeMenhCuc}`],
    ["Chủ mệnh", laSo.chuMenh],
    ["Chủ thân", laSo.chuThan],
    ["Lai nhân cung", laSo.laiNhanCung],
  ];
  return (
    <dl className="thong-tin chu-noi">
      {dong.map(([ten, giaTri, canChi]) => (
        <div key={ten} className="md:contents">
          <dt className="text-o-mo max-md:inline md:whitespace-nowrap">{ten}<span className="md:hidden">: </span></dt>
          <dd className={`wrap-anywhere max-md:inline ${canChi ? "md:whitespace-nowrap" : "md:col-span-2"}`}>{giaTri}</dd>
          {canChi && <dd className="max-md:inline"><span className="md:hidden"> </span>{canChi}</dd>}
        </div>
      ))}
    </dl>
  );
}
