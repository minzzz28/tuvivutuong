import type { Metadata } from "next";
import { CanhNen } from "@/components/CanhNen";
import { TrangLaSo } from "@/features/la-so/TrangLaSo";

export const metadata: Metadata = { title: "Lá số" };

export default function Trang() {
  return (
    <>
      <CanhNen kieu="mo" />
      <TrangLaSo />
    </>
  );
}
