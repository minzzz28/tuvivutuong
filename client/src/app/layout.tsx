import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.webp";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "TuviVuTuong", template: "%s | TuviVuTuong" },
  description: "Lập lá số tử vi 12 cung từ ngày giờ sinh.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <header className="border-b border-vang/30 bg-dem-dam text-vang">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
            <Link href="/" className="flex items-center gap-3 font-serif text-xl font-bold">
              <Image src={logo} alt="" sizes="64px" className="size-16 rounded-full" />
              TuviVuTuong
            </Link>
            <Link href="/lap-la-so" className="py-1 underline-offset-4 hover:underline">Lập lá số</Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-vang/30 px-4 py-4 text-center text-sm text-kem/80">
          Nội dung chỉ mang tính tham khảo.
        </footer>
      </body>
    </html>
  );
}
