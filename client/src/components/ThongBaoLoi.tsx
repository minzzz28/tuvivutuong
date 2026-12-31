export function ThongBaoLoi({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="rounded-lg border border-loi bg-[#2b1a2c] px-4 py-3 font-medium text-[#ffc9c4]">
      {children}
    </p>
  );
}
