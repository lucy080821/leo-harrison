// Chạy: node --experimental-strip-types scripts/upwork-data.test.mjs
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { getStatuses, getUpwork, jobId, parseUpwork, refreshState, saveStatus, saveUpwork } from "../src/lib/upwork.ts";

const job = { fit: "Cao", title: "t", url: "https://www.upwork.com/jobs/~021?utm_source=x", connects: 8, budget: "", proposals: "", group: "", client: "", why: "", note: "", applied: false };
const data = {
  updatedAt: "2026-12-25T06:00:00Z", connects: 25, jobs: [job],
  profile: { name: "n", title: "t", url: "https://www.upwork.com/freelancers/~01", rate: "", location: "", languages: "", reviews: "", skills: [] },
};
const bad = (over) => assert.throws(() => parseUpwork(JSON.stringify({ ...data, ...over })));

assert.equal(jobId(job.url), "~021");
assert.deepEqual(parseUpwork(JSON.stringify(data)), data);
assert.throws(() => parseUpwork("null"));
bad({ updatedAt: "x" });
bad({ profile: null });
bad({ jobs: [null] });
const advised = { ...data, jobs: [{ ...job, advice: { verdict: "Nên nộp", reason: "r" } }] };
assert.deepEqual(parseUpwork(JSON.stringify(advised)), advised);
for (const advice of [null, "Nên nộp", { verdict: "Có", reason: "r" }, { verdict: "Nên nộp" }]) bad({ jobs: [{ ...job, advice }] });
const withProfile = (over) => ({ ...data, profile: { ...data.profile, ...over } });
const full = withProfile({ overview: "o", sections: [{ title: "Học vấn", items: [{ name: "n", sub: "s" }] }] });
assert.deepEqual(parseUpwork(JSON.stringify(full)), full);
for (const over of [{ overview: 1 }, { sections: {} }, { sections: [{ title: "t" }] }, { sections: [{ title: "t", items: [{ name: "n", text: {} }] }] }])
  bad(withProfile(over));
bad({ jobs: [{ ...job, fit: "Thấp" }] });
for (const url of ["javascript:alert(1)", "https://evil.com/jobs/~021", "https://www.upwork.com.evil.com/jobs/~021"]) bad({ jobs: [{ ...job, url }] });

process.env.ADMIN_DATA_DIR = path.join(mkdtempSync(path.join(tmpdir(), "upwork-")), "moi");
assert.equal(await getUpwork(), null);
await saveUpwork(data);
await saveStatus("~021", "Đã nộp");
await saveStatus("~022", "Bỏ qua");
await saveUpwork(data);
assert.deepEqual(await getStatuses(), { "~021": "Đã nộp", "~022": "Bỏ qua" });
assert.deepEqual(readdirSync(process.env.ADMIN_DATA_DIR).sort(), ["upwork-status.json", "upwork.json"]);

const r = { startedAt: "2026-12-25T07:00:00Z", url: "" };
const at = (t) => Date.parse(`2026-12-25T${t}Z`);
assert.equal(refreshState(null, data.updatedAt), "idle");
assert.equal(refreshState(r, "2026-12-25T06:00:00Z", at("07:10:00")), "running");
assert.equal(refreshState(r, undefined, at("07:10:00")), "running");
assert.equal(refreshState(r, "2026-12-25T06:00:00Z", at("07:31:00")), "failed");
assert.equal(refreshState(r, "2026-12-25T07:05:00Z", at("07:10:00")), "idle");
console.log("ok");
