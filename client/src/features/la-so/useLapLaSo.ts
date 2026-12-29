"use client";

import { useRef, useState } from "react";
import type { LaSoHienThi, YeuCauLapLaSo } from "@tuvivutuong/shared";
import { lapLaSo } from "@/services/la-so.service";

/** Gọi API lập lá số và giữ kết quả, lỗi, trạng thái đang chờ. */
export function useLapLaSo() {
  const [ketQua, setKetQua] = useState<{ laSo: LaSoHienThi; hoTen: string } | null>(null);
  const [loi, setLoi] = useState<string | null>(null);
  const [dangCho, setDangCho] = useState(false);
  const lanGoi = useRef(0);

  /** Họ tên chỉ để hiện trên lá số, không gửi lên server. */
  async function lap(yeuCau: YeuCauLapLaSo, hoTen: string) {
    const lan = ++lanGoi.current;
    setDangCho(true);
    setLoi(null);
    try {
      const laSo = await lapLaSo(yeuCau);
      if (lan === lanGoi.current) setKetQua({ laSo, hoTen });
    } catch (e) {
      if (lan !== lanGoi.current) return;
      setKetQua(null); // không để lá số cũ nằm cạnh thông báo lỗi của ngày sinh mới
      setLoi(e instanceof Error ? e.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      if (lan === lanGoi.current) setDangCho(false);
    }
  }

  return { ketQua, loi, dangCho, lap };
}
