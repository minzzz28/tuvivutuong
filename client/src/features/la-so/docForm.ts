import type { YeuCauLapLaSo } from "@tuvivutuong/shared";

/** Đọc các ô nhập thành dữ liệu gửi lên server. Form nhanh không có họ tên. */
export function docForm(form: HTMLFormElement): { yeuCau: YeuCauLapLaSo; hoTen: string } {
  const f = new FormData(form);
  const so = (ten: string) => Number(f.get(ten));
  return {
    yeuCau: {
      lich: f.get("lich") as YeuCauLapLaSo["lich"],
      ngay: so("ngay"),
      thang: so("thang"),
      nam: so("nam"),
      nhuan: f.get("nhuan") === "on",
      gio: so("gio"),
      phut: so("phut"),
      muiGio: so("muiGio") as YeuCauLapLaSo["muiGio"],
      gioiTinh: f.get("gioiTinh") as YeuCauLapLaSo["gioiTinh"],
    },
    hoTen: String(f.get("hoTen") ?? "").trim(),
  };
}
