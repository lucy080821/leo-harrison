// Chạy: node --experimental-strip-types scripts/remote-jobs.test.mjs
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { getStatuses, getJobs, isSource, jobKey, parseJobs, refreshState, saveJobs, saveStatus } from "../src/lib/remoteJobs.ts";

const job = { fit: "Cao", title: "t", url: "https://www.upwork.com/jobs/~021?utm_source=x", connects: 8, budget: "", proposals: "", group: "", client: "", why: "", note: "", applied: false };
const data = {
  updatedAt: "2026-12-25T06:00:00Z", connects: 25, jobs: [job],
  profile: { name: "n", title: "t", url: "https://www.upwork.com/freelancers/~01", rate: "", location: "", languages: "", reviews: "", skills: [] },
};
const bad = (over) => assert.throws(() => parseJobs("upwork", JSON.stringify({ ...data, ...over })));

assert.equal(jobKey("upwork", job), "~021");
assert.deepEqual(parseJobs("upwork", JSON.stringify(data)), data);
assert.throws(() => parseJobs("upwork", "null"));
bad({ updatedAt: "x" });
bad({ profile: null });
bad({ jobs: [null] });
const advised = { ...data, jobs: [{ ...job, advice: { verdict: "Nên nộp", reason: "r" } }] };
assert.deepEqual(parseJobs("upwork", JSON.stringify(advised)), advised);
for (const advice of [null, "Nên nộp", { verdict: "Có", reason: "r" }, { verdict: "Nên nộp" }]) bad({ jobs: [{ ...job, advice }] });
const withProfile = (over) => ({ ...data, profile: { ...data.profile, ...over } });
const full = withProfile({ overview: "o", sections: [{ title: "Học vấn", items: [{ name: "n", sub: "s" }] }] });
assert.deepEqual(parseJobs("upwork", JSON.stringify(full)), full);
for (const over of [{ overview: 1 }, { sections: {} }, { sections: [{ title: "t" }] }, { sections: [{ title: "t", items: [{ name: "n", text: {} }] }] }])
  bad(withProfile(over));
bad({ jobs: [{ ...job, fit: "Thấp" }] });
for (const url of ["javascript:alert(1)", "https://evil.com/jobs/~021", "https://www.upwork.com.evil.com/jobs/~021"]) bad({ jobs: [{ ...job, url }] });

const sent = { title: "t", url: job.url, sentAt: data.updatedAt, bid: "$10", status: "Đã gửi", closed: false };
assert.deepEqual(parseJobs("upwork", JSON.stringify({ ...data, applications: [sent] })).applications, [sent]);
assert.equal(jobKey("upwork", sent), "~021");
for (const a of [null, { ...sent, url: "javascript:alert(1)" }, { ...sent, sentAt: "x" }, { ...sent, closed: undefined }]) bad({ applications: [a] });
bad({ applications: {} });

process.env.ADMIN_DATA_DIR = path.join(mkdtempSync(path.join(tmpdir(), "upwork-")), "moi");
assert.equal(await getJobs("upwork"), null);
await saveJobs("upwork", data);
await saveStatus("upwork", "~021", "Đã nộp");
await saveStatus("upwork", "~022", "Bỏ qua");
await saveJobs("upwork", data);
assert.deepEqual(await getStatuses("upwork"), { "~021": "Đã nộp", "~022": "Bỏ qua" });
assert.deepEqual(readdirSync(process.env.ADMIN_DATA_DIR).sort(), ["upwork-status.json", "upwork.json"]);

assert.ok(isSource("indeed") && !isSource("toString"));
const ij = { fit: "Cao", title: "Sales", company: "A", posted: "", url: "https://to.indeed.com/aa1", budget: "", group: "", client: "", why: "", note: "", applied: false };
const { updatedAt } = data;
const indeed = { updatedAt, profile: { ...data.profile, url: "https://profile.indeed.com" }, jobs: [ij] };
assert.deepEqual(parseJobs("indeed", JSON.stringify(indeed)), indeed);
assert.equal(jobKey("indeed", ij), jobKey("indeed", { ...ij, url: "https://to.indeed.com/bb2" }));
for (const j of [{ ...ij, company: undefined }, { ...ij, url: "https://to.indeed.com.evil.com/aa1" }, job])
  assert.throws(() => parseJobs("indeed", JSON.stringify({ ...indeed, jobs: [j] })));
assert.throws(() => parseJobs("upwork", JSON.stringify(indeed)));
await saveJobs("indeed", indeed);
await saveStatus("indeed", "a | sales", "Bỏ qua");
assert.equal(Object.keys(await getStatuses("upwork")).length, 2);

const r = { startedAt: "2026-12-25T07:00:00Z", url: "" };
const at = (t) => Date.parse(`2026-12-25T${t}Z`);
assert.equal(refreshState(null, data.updatedAt), "idle");
assert.equal(refreshState(r, "2026-12-25T06:00:00Z", at("07:10:00")), "running");
assert.equal(refreshState(r, undefined, at("07:10:00")), "running");
assert.equal(refreshState(r, "2026-12-25T06:00:00Z", at("07:31:00")), "failed");
assert.equal(refreshState(r, "2026-12-25T07:05:00Z", at("07:10:00")), "idle");
console.log("ok");
