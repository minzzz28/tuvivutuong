import canh from "@/assets/canh.webp";

/**
 * Cảnh trời sao phía sau trang. Mỗi trang tự chọn kiểu:
 * chu là cả trời và vịnh (trang chủ), sao là chỉ có trời sao, mo là cảnh nhạt cho trang nhiều nội dung.
 */
export function CanhNen({ kieu }: { kieu: "chu" | "sao" | "mo" }) {
  return <div aria-hidden="true" className={`canh canh-${kieu}`} style={{ backgroundImage: `url(${canh.src})` }} />;
}
