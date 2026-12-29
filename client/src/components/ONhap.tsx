const KIEU = "h-11 w-full min-w-0 rounded border border-vien bg-white px-2 text-base";

export function OChu(props: Omit<React.ComponentProps<"input">, "type" | "className">) {
  return <input type="text" className={KIEU} {...props} />;
}

export function OSo(props: Omit<React.ComponentProps<"input">, "type" | "className">) {
  return <input type="number" inputMode="numeric" className={KIEU} {...props} />;
}

export function OChon(props: Omit<React.ComponentProps<"select">, "className">) {
  return <select className={KIEU} {...props} />;
}

export function NutTron({ nhan, ...props }: { nhan: string } & Omit<React.ComponentProps<"input">, "type" | "className">) {
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-2">
      <input type="radio" className="size-5 accent-dem" {...props} />
      {nhan}
    </label>
  );
}
