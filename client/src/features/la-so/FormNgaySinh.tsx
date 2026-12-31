"use client";

import { useState, type FormEvent } from "react";
import { DaiO, OChu } from "@/components/ONhap";
import { ThongBaoLoi } from "@/components/ThongBaoLoi";
import { ConDau, DaiHoaVan } from "./ConDau";
import { docForm } from "./docForm";
import { cauGio, gioDiaChi } from "./gioSinh";
import { useLaSo } from "./LaSoContext";
import { NhomGioiTinh, NhomGioSinh, NhomNgaySinh } from "./NhomNgayGio";
import { TrongDong } from "./TrongDong";
import { useLapLaSo } from "./useLapLaSo";

type Gio = { gio: number; phut: number; muiGio: number };

/** Form đầy đủ, nằm trên trống đồng mờ. Chọn giờ sinh thì chi của giờ đó sáng lên trên trống. */
export function FormNgaySinh() {
  const { daLap } = useLaSo();
  const cu = daLap?.yeuCau;
  const { gui, loi, dangCho } = useLapLaSo();
  const [gio, setGio] = useState<Gio | null>(cu ?? null);
  const chi = gio && gioDiaChi(gio.gio, gio.phut, gio.muiGio);

  function docGio(e: FormEvent<HTMLFormElement>) {
    const daChon = new FormData(e.currentTarget).has("gio"); // ô còn ở dòng "Chọn" thì không có trong FormData
    setGio(daChon ? docForm(e.currentTarget).yeuCau : null);
  }

  return (
    <section className="nen-trong-dong">
      <TrongDong chiSang={chi} dangCho={dangCho} />
      <div className="rong">
        <form onSubmit={gui} onChange={docGio} className="khung-form">
          <ConDau />
          <div className="col-span-full text-center">
            <h1 className="tua text-[31px] text-vang-sang md:text-[46px]">Lập lá số tử vi</h1>
            <DaiHoaVan />
          </div>

          <div className="col-span-full">
            <DaiO>
              <OChu nhan="Họ và tên" name="hoTen" maxLength={40} autoComplete="off" placeholder="Không bắt buộc" defaultValue={daLap?.hoTen} />
            </DaiO>
          </div>
          <NhomNgaySinh cu={cu} />
          <NhomGioSinh cu={cu} duoi={gio && chi !== null && <p aria-live="polite" className="duoi-dai">{cauGio(chi, gio.muiGio)}</p>} />
          <NhomGioiTinh cu={cu} />

          {loi && <div className="col-span-full"><ThongBaoLoi>{loi}</ThongBaoLoi></div>}
          <button disabled={dangCho} className="nut nut-vang nut-form">{dangCho ? "Đang an sao…" : "Lập lá số"}</button>
        </form>
      </div>
    </section>
  );
}
