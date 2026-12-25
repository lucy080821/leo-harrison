import { createHash, timingSafeEqual } from "node:crypto";

const sha = (s: string) => createHash("sha256").update(s).digest();

/** Kiểm tra header Basic Auth với ADMIN_USER / ADMIN_PASSWORD. Chưa đặt mật khẩu thì luôn từ chối. */
export function isAdmin(authorization: string | null) {
  const { ADMIN_USER = "admin", ADMIN_PASSWORD } = process.env;
  if (!ADMIN_PASSWORD || !authorization?.startsWith("Basic ")) return false;
  const given = Buffer.from(authorization.slice(6), "base64").toString("utf8");
  return timingSafeEqual(sha(given), sha(`${ADMIN_USER}:${ADMIN_PASSWORD}`));
}
