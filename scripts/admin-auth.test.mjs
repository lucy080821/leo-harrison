// Chạy: node --experimental-strip-types scripts/admin-auth.test.mjs
import assert from "node:assert/strict";
import { isAdmin } from "../src/lib/adminAuth.ts";

const basic = (s) => `Basic ${Buffer.from(s).toString("base64")}`;

delete process.env.ADMIN_USER;
delete process.env.ADMIN_PASSWORD;
assert.equal(isAdmin(basic("admin:")), false, "chưa đặt mật khẩu thì khoá");
assert.equal(isAdmin(basic("admin:undefined")), false);

process.env.ADMIN_PASSWORD = "mật:khẩu";
assert.equal(isAdmin(null), false);
assert.equal(isAdmin(basic("admin:sai")), false);
assert.equal(isAdmin(basic("khac:mật:khẩu")), false);
assert.equal(isAdmin(basic("admin:mật:khẩu")), true);
console.log("ok");
