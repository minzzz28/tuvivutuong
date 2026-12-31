"use client";

import { useState, type ReactNode } from "react";
import type { YeuCauLapLaSo } from "@tuvivutuong/shared";
import { LuaChon } from "@/components/LuaChon";
import { NhomO, OChon, ONut, OSo } from "@/components/ONhap";

// Ba nhóm ô dùng chung cho form đầy đủ và form nhanh ở trang chủ. "cu" là những gì đã điền lần trước.

const day = (tu: number, den: number) => Array.from({ length: den - tu + 1 }, (_, i) => tu + i);
type Cu = { cu?: YeuCauLapLaSo };

export function NhomNgaySinh({ cu }: Cu) {
  const [am, setAm] = useState(cu?.lich === "am");
  const [ngay, setNgay] = useState(cu ? String(cu.ngay) : "");

  function doiLich(sangAm: boolean) {
    setAm(sangAm);
    if (sangAm && ngay === "31") setNgay(""); // tháng âm lịch không có ngày 31
  }

  return (
    <NhomO
      ten="Ngày sinh"
      ben={<LuaChon nhan="Loại lịch" muc={["Dương lịch", "Âm lịch"]} thuHai={am} onDoi={doiLich} />}
      duoi={am && (
        <div className="duoi-dai">
          <label className="thang-nhuan"><input type="checkbox" name="nhuan" defaultChecked={cu?.nhuan} />Sinh vào tháng nhuận</label>
        </div>
      )}
    >
      <input type="hidden" name="lich" value={am ? "am" : "duong"} />
      <OChon nhan="Ngày" name="ngay" required value={ngay} onChange={(e) => setNgay(e.target.value)}>
        <option value="" disabled>Chọn</option>
        {day(1, am ? 30 : 31).map((n) => <option key={n}>{n}</option>)}
      </OChon>
      <OChon nhan="Tháng" name="thang" required defaultValue={cu?.thang ?? ""}>
        <option value="" disabled>Chọn</option>
        {day(1, 12).map((n) => <option key={n}>{n}</option>)}
      </OChon>
      <OSo nhan="Năm" name="nam" placeholder="1998" min={1901} max={2099} required autoComplete="off" defaultValue={cu?.nam} />
    </NhomO>
  );
}

export function NhomGioSinh({ cu, duoi }: Cu & { duoi?: ReactNode }) {
  return (
    <NhomO ten="Giờ sinh" duoi={duoi}>
      <OChon nhan="Giờ" name="gio" required defaultValue={cu?.gio ?? ""}>
        <option value="" disabled>Chọn</option>
        {day(0, 23).map((n) => <option key={n}>{n}</option>)}
      </OChon>
      <OChon nhan="Phút" name="phut" defaultValue={cu?.phut ?? 0}>
        {day(0, 59).map((n) => <option key={n} value={n}>{String(n).padStart(2, "0")}</option>)}
      </OChon>
      <OChon nhan="Múi giờ" name="muiGio" defaultValue={cu?.muiGio ?? 7}>
        {[7, 8, 9].map((n) => <option key={n} value={n}>GMT+{n}</option>)}
      </OChon>
    </NhomO>
  );
}

/** Nam đi với hào dương (vạch liền), nữ đi với hào âm (vạch đứt). */
export function NhomGioiTinh({ cu }: Cu) {
  return (
    <NhomO ten="Giới tính">
      <ONut nhan="Nam" name="gioiTinh" value="nam" required defaultChecked={cu?.gioiTinh === "nam"} hinh={<Hao ve="M1 4H29" />} />
      <ONut nhan="Nữ" name="gioiTinh" value="nu" required defaultChecked={cu?.gioiTinh === "nu"} hinh={<Hao ve="M1 4H12M18 4H29" />} />
    </NhomO>
  );
}

function Hao({ ve }: { ve: string }) {
  return <svg viewBox="0 0 30 8" aria-hidden="true" className="h-2 w-[30px] stroke-vang" strokeWidth="3"><path d={ve} /></svg>;
}
