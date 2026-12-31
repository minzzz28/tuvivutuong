import type { Metadata } from "next";
import Link from "next/link";
import { CanhNen } from "@/components/CanhNen";

export const metadata: Metadata = { title: "Không tìm thấy trang" };

export default function KhongTimThay() {
  return (
    <section className="rong py-24 text-center">
      <CanhNen kieu="mo" />
      <h1 className="tua text-[38px] text-vang-sang">Không tìm thấy trang</h1>
      <p className="mt-3 mb-7 text-lg">Địa chỉ này không có hoặc đã đổi.</p>
      <Link href="/lap-la-so" className="nut nut-vang">Lập lá số</Link>
    </section>
  );
}
