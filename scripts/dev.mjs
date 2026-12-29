// Chạy client và server cùng lúc. Một bên dừng thì dừng cả hai.
import { spawn, spawnSync } from 'node:child_process';

const con = ['server', 'client'].map(ten => {
  const p = spawn(`npm run dev -w ${ten}`, { shell: true, stdio: 'inherit' });
  p.on('exit', ma => dung(ma ?? 0));
  return p;
});

let dangDung = false;
function dung(ma) {
  if (dangDung) return;
  dangDung = true;
  for (const p of con) {
    if (p.exitCode !== null) continue;
    // Windows không tự dừng tiến trình con của npm
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(p.pid), '/T', '/F'], { stdio: 'ignore' });
    else p.kill('SIGTERM');
  }
  process.exit(ma);
}
process.on('SIGINT', () => dung(0));
process.on('SIGTERM', () => dung(0));
