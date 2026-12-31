import type { ReactNode } from "react";

type Bo<T extends "input" | "select"> = Omit<React.ComponentProps<T>, "type" | "className"> & { nhan: string };

/** Các ô cùng nhóm ghép thành một dải, nhãn nhỏ nằm trong từng ô. */
export function DaiO({ children }: { children: ReactNode }) {
  return <div className="dai-o">{children}</div>;
}

export function OChu({ nhan, ...props }: Bo<"input">) {
  return <label className="o-nhap"><span>{nhan}</span><input type="text" {...props} /></label>;
}

export function OSo({ nhan, ...props }: Bo<"input">) {
  return <label className="o-nhap"><span>{nhan}</span><input type="number" inputMode="numeric" {...props} /></label>;
}

export function OChon({ nhan, ...props }: Bo<"select">) {
  return <label className="o-nhap"><span>{nhan}</span><select {...props} /></label>;
}

/** Một lựa chọn chiếm cả ô, chỉ chọn được một ô trong dải. */
export function ONut({ nhan, hinh, ...props }: Bo<"input"> & { hinh?: ReactNode }) {
  return <label className="o-nhap o-nut"><input type="radio" {...props} />{hinh}{nhan}</label>;
}

/** Một nhóm ô có tên. "ben" là phần nằm bên phải tên nhóm, "duoi" là dòng ngay dưới dải ô. */
export function NhomO({ ten, ben, duoi, children }: { ten: string; ben?: ReactNode; duoi?: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="nhom-o">
      <legend>{ten}</legend>
      {ben && <div className="nhom-o-ben">{ben}</div>}
      <DaiO>{children}</DaiO>
      {duoi}
    </fieldset>
  );
}
