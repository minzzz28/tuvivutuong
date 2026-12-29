import type { Metadata } from "next";
import { LapLaSo } from "@/features/la-so/LapLaSo";

export const metadata: Metadata = { title: "Lập lá số" };

export default function TrangLapLaSo() {
  return <LapLaSo />;
}
