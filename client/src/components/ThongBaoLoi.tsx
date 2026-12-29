export function ThongBaoLoi({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="rounded border border-son bg-white px-3 py-2 font-medium text-son">
      {children}
    </p>
  );
}
