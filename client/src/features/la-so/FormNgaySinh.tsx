"use client";

import { useState, type FormEvent } from "react";
import type { YeuCauLapLaSo } from "@tuvivutuong/shared";
import { NutTron, OChon, OChu, OSo } from "@/components/ONhap";

const day = (tu: number, den: number) => Array.from({ length: den - tu + 1 }, (_, i) => tu + i);

export function FormNgaySinh({ dangCho, onLap }: { dangCho: boolean; onLap: (yeuCau: YeuCauLapLaSo, hoTen: string) => void }) {
  const [lich, setLich] = useState<"duong" | "am">("duong");

  function gui(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const so = (ten: string) => Number(f.get(ten));
    onLap({
      lich,
      ngay: so("ngay"),
      thang: so("thang"),
      nam: so("nam"),
      nhuan: f.get("nhuan") === "on",
      gio: so("gio"),
      phut: so("phut"),
      muiGio: so("muiGio") as YeuCauLapLaSo["muiGio"],
      gioiTinh: f.get("gioiTinh") as YeuCauLapLaSo["gioiTinh"],
    }, String(f.get("hoTen") ?? "").trim());
  }

  return (
    <form onSubmit={gui} className="mx-auto grid w-full max-w-xl gap-4 rounded border-2 border-vang bg-giay p-4 text-muc sm:p-6">
      <label className="block">
        <span className="mb-1 block font-semibold">Họ và tên</span>
        <OChu name="hoTen" maxLength={40} autoComplete="off" placeholder="Không bắt buộc" />
      </label>

      <fieldset>
        <legend className="mb-1 font-semibold">Ngày sinh</legend>
        <div className="grid grid-cols-3 gap-2">
          <OChon name="ngay" aria-label="Ngày" required defaultValue="">
            <option value="" disabled>Ngày</option>
            {day(1, lich === "am" ? 30 : 31).map((n) => <option key={n} value={n}>{n}</option>)}
          </OChon>
          <OChon name="thang" aria-label="Tháng" required defaultValue="">
            <option value="" disabled>Tháng</option>
            {day(1, 12).map((n) => <option key={n} value={n}>Tháng {n}</option>)}
          </OChon>
          <OSo name="nam" aria-label="Năm sinh" placeholder="Năm" min={1901} max={2099} required />
        </div>
        <div className="mt-1 flex flex-wrap gap-x-6">
          <NutTron name="lich" nhan="Lịch dương" checked={lich === "duong"} onChange={() => setLich("duong")} />
          <NutTron name="lich" nhan="Lịch âm" checked={lich === "am"} onChange={() => setLich("am")} />
          {lich === "am" && (
            <label className="flex min-h-10 cursor-pointer items-center gap-2">
              <input type="checkbox" name="nhuan" className="size-5 accent-dem" />
              Tháng nhuận
            </label>
          )}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1 font-semibold">Giờ sinh</legend>
        <div className="grid grid-cols-3 gap-2">
          <OChon name="gio" aria-label="Giờ" required defaultValue="">
            <option value="" disabled>Giờ</option>
            {day(0, 23).map((n) => <option key={n} value={n}>{n} giờ</option>)}
          </OChon>
          <OChon name="phut" aria-label="Phút" defaultValue={0}>
            {day(0, 59).map((n) => <option key={n} value={n}>{n} phút</option>)}
          </OChon>
          <OChon name="muiGio" aria-label="Múi giờ" defaultValue={7}>
            {[7, 8, 9].map((n) => <option key={n} value={n}>GMT+{n}</option>)}
          </OChon>
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-semibold">Giới tính</legend>
        <div className="flex gap-x-6">
          <NutTron name="gioiTinh" value="nam" nhan="Nam" required />
          <NutTron name="gioiTinh" value="nu" nhan="Nữ" required />
        </div>
      </fieldset>

      <button
        disabled={dangCho}
        className="h-12 cursor-pointer rounded bg-dem text-lg font-semibold text-vang hover:bg-dem-dam disabled:cursor-wait disabled:opacity-60"
      >
        {dangCho ? "Đang lập…" : "Lập lá số"}
      </button>
    </form>
  );
}
