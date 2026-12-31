"use client";

import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { LaSoHienThi, YeuCauLapLaSo } from "@tuvivutuong/shared";
import { lapLaSo } from "@/services/la-so.service";

/** Những gì người dùng đã điền. Chỉ phần này được giữ trong tab. */
interface DaDien {
  /** Chỉ để hiện trên lá số, không gửi lên server. */
  hoTen: string;
  /** Để khi quay lại sửa thì form còn nguyên, và để lập lại lá số khi tải lại trang. */
  yeuCau: YeuCauLapLaSo;
}
export interface LaSoDaLap extends DaDien {
  laSo: LaSoHienThi;
}

interface GiaTri {
  daLap: LaSoDaLap | null;
  setDaLap: (moi: LaSoDaLap) => void;
  /** Đang mở lại lá số sau khi tải lại trang. */
  dangMo: boolean;
  /** Vì sao chưa mở lại được. */
  loi: string | null;
  moLai: () => Promise<void>;
}
const LaSoContext = createContext<GiaTri | null>(null);

// sessionStorage chỉ thuộc về một tab, đóng tab là trình duyệt xóa. Người dùng có thể chặn nó nên phải bắt lỗi.
const KHOA = "la-so-dang-xem";

function docTab(): DaDien | null {
  try {
    return JSON.parse(sessionStorage.getItem(KHOA) ?? "null");
  } catch {
    return null;
  }
}

function ghiTab({ hoTen, yeuCau }: DaDien) {
  try {
    sessionStorage.setItem(KHOA, JSON.stringify({ hoTen, yeuCau }));
  } catch {
    // Không ghi được thì vẫn xem lá số bình thường, chỉ mất khi tải lại trang
  }
}

/**
 * Giữ lá số vừa lập khi chuyển trang và khi tải lại trang.
 * Tải lại thì lập lại từ những gì đã điền, nên lá số luôn theo bản mới nhất của web.
 * Không đưa ngày sinh lên địa chỉ web, không lưu vào database.
 */
export function LaSoProvider({ children }: { children: ReactNode }) {
  const [daLap, setLa] = useState<LaSoDaLap | null>(null);
  const [dangMo, setDangMo] = useState(true); // máy chủ chưa biết tab có gì, nên trang hiện trạng thái chờ trước
  const [loi, setLoi] = useState<string | null>(null);

  const setDaLap = useCallback((moi: LaSoDaLap) => {
    ghiTab(moi);
    setLa(moi);
    setLoi(null);
  }, []);

  const moLai = useCallback(async () => {
    const cu = docTab();
    try {
      if (cu) {
        const laSo = await lapLaSo(cu.yeuCau);
        setLa((dangCo) => dangCo ?? { ...cu, laSo }); // trong lúc chờ đã lập lá mới thì giữ lá mới
      }
      setLoi(null);
    } catch (e) {
      setLoi(e instanceof Error ? e.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setDangMo(false);
    }
  }, []);

  useEffect(() => {
    // Đọc sau khi trang đã gắn xong, vì sessionStorage chỉ có ở trình duyệt
    queueMicrotask(moLai);
  }, [moLai]);

  const giaTri = useMemo(() => ({ daLap, setDaLap, dangMo, loi, moLai }), [daLap, setDaLap, dangMo, loi, moLai]);
  return <LaSoContext value={giaTri}>{children}</LaSoContext>;
}

export function useLaSo(): GiaTri {
  const giaTri = use(LaSoContext);
  if (!giaTri) throw new Error("useLaSo phải nằm trong LaSoProvider");
  return giaTri;
}
