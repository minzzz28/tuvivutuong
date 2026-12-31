import { CanhNen } from "@/components/CanhNen";
import { FormNhanh } from "@/features/la-so/FormNhanh";
import { CauBuom } from "@/features/trang-chu/CauBuom";
import { ThienBan } from "@/features/trang-chu/ThienBan";

export default function TrangChu() {
  return (
    <>
      <CanhNen kieu="chu" />
      <div className="rong grid grid-cols-[minmax(0,1fr)] gap-[84px] pb-[70px] md:gap-[120px] md:pb-[110px]">
        <section>
          <div className="dau-trang-chu">
            <div>
              <h1 className="tua">Trải lá số,<br />hiểu chính mình</h1>
              <p>Nhập ngày giờ sinh, mở ra lá số 12 cung đủ sao. Dùng được cả lịch dương và lịch âm.</p>
            </div>
            <ThienBan />
          </div>
          <FormNhanh />
        </section>

        <CauBuom />
      </div>
    </>
  );
}
