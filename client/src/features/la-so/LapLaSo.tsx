"use client";

import { ThongBaoLoi } from "@/components/ThongBaoLoi";
import { FormNgaySinh } from "./FormNgaySinh";
import { LaSo12Cung } from "./LaSo12Cung";
import { useLapLaSo } from "./useLapLaSo";

export function LapLaSo() {
  const { ketQua, loi, dangCho, lap } = useLapLaSo();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <h1 className="text-center font-serif text-3xl font-bold text-vang">Lập lá số tử vi</h1>
      <FormNgaySinh dangCho={dangCho} onLap={lap} />
      {loi && <div className="mx-auto w-full max-w-xl"><ThongBaoLoi>{loi}</ThongBaoLoi></div>}
      {/* key: lá số mới thì chọn lại cung Mệnh */}
      {ketQua && (
        <LaSo12Cung
          key={JSON.stringify([ketQua.laSo.ngayDuong, ketQua.laSo.gioSinh, ketQua.laSo.amDuong])}
          laSo={ketQua.laSo}
          hoTen={ketQua.hoTen}
        />
      )}
    </div>
  );
}
