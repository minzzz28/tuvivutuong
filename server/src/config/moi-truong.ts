// Nơi duy nhất đọc biến môi trường.
try {
  process.loadEnvFile();
} catch {
  // Chưa có .env thì dùng giá trị mặc định
}

export const moiTruong = {
  port: Number(process.env.SERVER_PORT) || 4000,
  databaseUrl: process.env.DATABASE_URL || null,
};
