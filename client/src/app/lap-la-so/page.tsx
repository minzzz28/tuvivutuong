import type { Metadata } from "next";
import { CanhNen } from "@/components/CanhNen";
import { FormNgaySinh } from "@/features/la-so/FormNgaySinh";

export const metadata: Metadata = { title: "Lập lá số" };

export default function TrangLapLaSo() {
  return (
    <>
      <CanhNen kieu="sao" />
      <FormNgaySinh />
    </>
  );
}
