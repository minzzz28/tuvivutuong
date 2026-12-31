"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { lapLaSo } from "@/services/la-so.service";
import { docForm } from "./docForm";
import { useLaSo } from "./LaSoContext";

/** Gửi form lên API rồi mở trang lá số. Giữ trạng thái đang chờ và câu báo lỗi cho form. */
export function useLapLaSo() {
  const { setDaLap } = useLaSo();
  const router = useRouter();
  const [loi, setLoi] = useState<string | null>(null);
  const [dangCho, setDangCho] = useState(false);

  async function gui(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { yeuCau, hoTen } = docForm(e.currentTarget);
    setDangCho(true);
    setLoi(null);
    try {
      setDaLap({ laSo: await lapLaSo(yeuCau), hoTen, yeuCau });
      router.push("/la-so");
    } catch (e) {
      setLoi(e instanceof Error ? e.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setDangCho(false);
    }
  }

  return { gui, loi, dangCho };
}
