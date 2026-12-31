interface Props {
  nhan: string;
  muc: [string, string];
  /** true là đang chọn mục thứ hai. */
  thuHai: boolean;
  onDoi: (thuHai: boolean) => void;
}

/** Hai nút liền nhau, chọn một trong hai. */
export function LuaChon({ nhan, muc, thuHai, onDoi }: Props) {
  return (
    <div role="group" aria-label={nhan} className="chon">
      {muc.map((ten, i) => (
        <button key={ten} type="button" aria-pressed={thuHai === (i === 1)} onClick={() => onDoi(i === 1)}>{ten}</button>
      ))}
    </div>
  );
}
