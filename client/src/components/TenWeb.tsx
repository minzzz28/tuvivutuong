import Image from "next/image";
import Link from "next/link";
import chu from "@/assets/chu.webp";
import huyHieu from "@/assets/huy-hieu.webp";
import { diem, nhieu, RangCua, VONG } from "./hoaVan";

/** Huy hiệu rồng phượng và nét chữ TuviVuTuong, cả hai lấy từ tranh logo. */
export function TenWeb() {
  return (
    <Link href="/" className="mr-auto flex items-center gap-3">
      <span className="relative size-15 flex-none text-vang md:size-18">
        <Image src={huyHieu} alt="" sizes="54px" className="absolute inset-[12.5%] size-3/4 rounded-full" />
        <svg viewBox="-60 -60 120 120" aria-hidden="true" className="absolute inset-0 size-full" fill="none" stroke="currentColor">
          <circle r="44" strokeWidth="1.2" />
          <RangCua r={46} R={51} n={36} />
          <circle r="53" strokeWidth=".9" />
          <circle r="59" strokeWidth="1.2" />
          <path strokeWidth=".9" d={nhieu(12, (i) => `M${diem(53, ((i + 0.5) * VONG) / 12)}L${diem(59, ((i + 0.5) * VONG) / 12)}`)} />
        </svg>
      </span>
      <Image src={chu} alt="TuviVuTuong" sizes="200px" className="mt-1.5 h-auto w-[158px] md:w-[200px]" />
    </Link>
  );
}
