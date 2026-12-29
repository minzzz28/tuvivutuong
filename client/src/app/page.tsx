import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.webp";

export default function TrangChu() {
  return (
    <section className="mx-auto max-w-xl text-center">
      <h1>
        <Image
          src={logo}
          alt="TuviVuTuong. Khám phá vận mệnh, kiến tạo tương lai"
          sizes="(max-width: 608px) calc(100vw - 32px), 576px"
          preload
          className="mx-auto h-auto w-full max-w-[max(18rem,calc(100dvh-20rem))] rounded-lg"
        />
      </h1>
      <p className="mt-6 text-lg">Nhập ngày giờ sinh để xem lá số tử vi 12 cung của bạn.</p>
      <Link
        href="/lap-la-so"
        className="mt-5 inline-block rounded bg-vang px-8 py-3 text-lg font-semibold text-dem-dam hover:bg-vang-sang"
      >
        Lập lá số
      </Link>
    </section>
  );
}
