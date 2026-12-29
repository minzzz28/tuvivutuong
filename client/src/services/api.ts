import type { LoiApi } from "@tuvivutuong/shared";

/** Gửi dữ liệu tới server. Lỗi luôn ném ra Error có câu đọc được. */
export async function guiApi<T>(duongDan: string, duLieu: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`/api${duongDan}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(duLieu),
    });
  } catch {
    throw new Error("Không kết nối được. Hãy kiểm tra mạng rồi thử lại.");
  }
  if (!res.ok) {
    const loi = (await res.json().catch(() => null)) as LoiApi | null;
    throw new Error(loi?.thongBao ?? "Server chưa sẵn sàng, vui lòng thử lại sau.");
  }
  return (await res.json()) as T;
}
