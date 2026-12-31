"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Làm xong chức năng nào thì thêm mục của chức năng đó. "thuoc" là các trang cũng tính là đang ở mục này.
const MUC = [{ href: "/lap-la-so", ten: "Lập lá số", thuoc: ["/lap-la-so", "/la-so"] }];

export function MenuChinh() {
  const duongDan = usePathname();
  return (
    <nav aria-label="Chính" className="flex items-center gap-x-8">
      {MUC.map(({ href, ten, thuoc }) => (
        <Link
          key={href}
          href={href}
          aria-current={thuoc.includes(duongDan) ? "page" : undefined}
          className="border-b-2 border-transparent py-2 whitespace-nowrap hover:text-vang-sang aria-[current]:border-vang aria-[current]:text-vang-sang"
        >
          {ten}
        </Link>
      ))}
    </nav>
  );
}
