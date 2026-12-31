import type { Metadata } from "next";
import { Be_Vietnam_Pro, Charm, Noto_Serif_Display, Roboto_Condensed } from "next/font/google";
import Link from "next/link";
import { MenuChinh } from "@/components/MenuChinh";
import { TenWeb } from "@/components/TenWeb";
import { LaSoProvider } from "@/features/la-so/LaSoContext";
import "./globals.css";

// Phông tải về lúc build và nằm cùng web, trình duyệt của người dùng không gọi sang Google.
const tua = Noto_Serif_Display({ subsets: ["vietnamese", "latin"], variable: "--phong-tua" });
const chu = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "500", "600", "700"], variable: "--phong-chu" });
const so = Roboto_Condensed({ subsets: ["vietnamese", "latin"], variable: "--phong-so", preload: false });
const but = Charm({ subsets: ["vietnamese", "latin"], weight: "700", variable: "--phong-but", preload: false });

export const metadata: Metadata = {
  title: { default: "TuviVuTuong", template: "%s | TuviVuTuong" },
  description: "Lập lá số tử vi 12 cung từ ngày giờ sinh.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${tua.variable} ${chu.variable} ${so.variable} ${but.variable}`}>
      <body>
        <header className="border-b border-ke bg-[rgb(9_15_32/.55)]">
          <div className="rong flex min-h-22 items-center gap-4 py-2">
            <TenWeb />
            <MenuChinh />
          </div>
        </header>
        <LaSoProvider>
          <main>{children}</main>
        </LaSoProvider>
        <footer className="border-t border-ke text-[15px] text-cat">
          <div className="rong flex flex-wrap items-center gap-x-10 gap-y-3 pt-8 pb-4">
            <div className="mr-auto">
              <TenWeb />
              <p className="mt-2">Lập lá số tử vi 12 cung từ ngày giờ sinh.</p>
            </div>
            <Link href="/lap-la-so" className="py-2 hover:text-vang-sang">Lập lá số</Link>
          </div>
          <p className="px-4 pb-6 text-center">Nội dung chỉ mang tính tham khảo.</p>
        </footer>
      </body>
    </html>
  );
}
