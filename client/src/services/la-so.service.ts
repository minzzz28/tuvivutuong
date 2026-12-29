import type { LaSoHienThi, YeuCauLapLaSo } from "@tuvivutuong/shared";
import { guiApi } from "./api";

export const lapLaSo = (yeuCau: YeuCauLapLaSo) => guiApi<LaSoHienThi>("/la-so", yeuCau);
