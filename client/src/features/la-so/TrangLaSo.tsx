"use client";

import Link from "next/link";
import { MatTrong } from "@/components/hoaVan";
import { ThongBaoLoi } from "@/components/ThongBaoLoi";
import { LaSo12Cung } from "./LaSo12Cung";
import { useLaSo } from "./LaSoContext";

const MUC = "flex items-center gap-3 rounded-md px-3 py-2.5";

export function TrangLaSo() {
  const { daLap, dangMo, loi, moLai } = useLaSo();
  if (!daLap) return dangMo ? <DangMo /> : loi ? <MoLoi loi={loi} moLai={moLai} /> : <ChuaCoLaSo />;
  const { laSo, hoTen, yeuCau } = daLap;

  return (
    <div className="rong grid items-start gap-[18px] pt-4 pb-14 min-[1100px]:grid-cols-[200px_minmax(0,1fr)] min-[1100px]:gap-[26px] min-[1100px]:pt-7 min-[1440px]:grid-cols-[232px_minmax(0,1fr)]">
      <aside className="grid gap-3 min-[1100px]:sticky min-[1100px]:top-5 min-[1100px]:gap-5">
        <div className="min-[1100px]:px-3">
          <h1 className="tua text-[29px] wrap-anywhere text-vang-sang">{hoTen || "Lá số tử vi"}</h1>
          <p className="text-[14.5px] text-cat">
            {yeuCau.gioiTinh === "nam" ? "Nam" : "Nữ"}, {laSo.ngayDuong}, {laSo.gioSinh.split(", ")[1]}
          </p>
        </div>
        {/* Có thêm mục nào thì thêm vào menu này */}
        <nav aria-label="Các mục của lá số" className="flex gap-1 min-[1100px]:grid">
          <Link href="/la-so" aria-current="page" className={`${MUC} bg-mat-2 font-semibold text-vang-sang inset-ring inset-ring-ke`}>
            <Hinh ve="M3.5 3.5h17v17h-17zM8 8h8v8H8zM12 3.5V8M12 16v4.5M3.5 12H8M16 12h4.5" />Lá số
          </Link>
          <Link href="/lap-la-so" className={`${MUC} text-cat hover:bg-[rgb(33_53_97/.6)] hover:text-nga`}>
            <Hinh ve="M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19zM14 6.500l3.500 3.500" />Sửa thông tin
          </Link>
        </nav>
      </aside>
      <LaSo12Cung laSo={laSo} hoTen={hoTen} />
    </div>
  );
}

function Hinh({ ve }: { ve: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[21px] flex-none" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={ve} />
    </svg>
  );
}

function DangMo() {
  return (
    <div className="rong py-20 text-center text-cat" role="status">
      <svg viewBox="-200 -200 400 400" aria-hidden="true" className="mx-auto mb-5 size-40 text-vang opacity-60 motion-safe:animate-[quay_9s_linear_infinite]"><MatTrong /></svg>
      Đang an sao…
    </div>
  );
}

function MoLoi({ loi, moLai }: { loi: string; moLai: () => void }) {
  return (
    <div className="rong py-20">
      <div className="khoi mx-auto grid max-w-lg gap-5 text-center">
        <h1 className="tua text-[29px] text-vang-sang">Chưa mở lại được lá số</h1>
        <ThongBaoLoi>{loi}</ThongBaoLoi>
        <div className="flex flex-wrap justify-center gap-3">
          <button type="button" onClick={moLai} className="nut nut-vang">Mở lại lá số</button>
          <Link href="/lap-la-so" className="nut nut-vien">Nhập lại</Link>
        </div>
      </div>
    </div>
  );
}

function ChuaCoLaSo() {
  return (
    <div className="rong py-20">
      <div className="khoi mx-auto max-w-lg text-center">
        <h1 className="tua text-[29px] text-vang-sang">Chưa có lá số nào</h1>
        <p className="mt-2 mb-6 text-cat">Lá số chỉ hiện sau khi bạn nhập ngày giờ sinh. Đóng tab thì cần nhập lại.</p>
        <Link href="/lap-la-so" className="nut nut-vang">Lập lá số</Link>
      </div>
    </div>
  );
}
