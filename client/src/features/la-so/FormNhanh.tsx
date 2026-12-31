"use client";

import Link from "next/link";
import { ThongBaoLoi } from "@/components/ThongBaoLoi";
import { NhomGioiTinh, NhomGioSinh, NhomNgaySinh } from "./NhomNgayGio";
import { useLapLaSo } from "./useLapLaSo";

/** Form ở trang chủ, chỉ có những ô bắt buộc để lập lá số. */
export function FormNhanh() {
  const { gui, loi, dangCho } = useLapLaSo();
  return (
    <>
      <form onSubmit={gui} aria-label="Lập lá số nhanh" className="form-nhanh">
        <NhomNgaySinh />
        <NhomGioSinh />
        <NhomGioiTinh />
        <button disabled={dangCho} className="nut nut-vang">{dangCho ? "Đang an sao…" : "Lập lá số"}</button>
        {loi && <div className="col-span-full"><ThongBaoLoi>{loi}</ThongBaoLoi></div>}
      </form>
      <Link href="/lap-la-so" className="duong-dan mt-3 inline-block py-2 text-[15.5px] text-shadow-[0_1px_8px_rgb(6_12_30),0_0_3px_rgb(6_12_30)]">
        Điền thêm họ tên
      </Link>
    </>
  );
}
