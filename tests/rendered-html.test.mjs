import assert from "node:assert/strict";
import test from "node:test";

const routes = [
  {
    path: "/",
    title: "Dustin Shiers — Systems, AI &amp; Automation",
    text: "practical intelligence",
    includesSiteImage: true,
  },
  {
    path: "/hermes-backup",
    title: "Hermes Backup — Personal encrypted off-site backups",
    text: "Files created by the app",
    includesSiteImage: false,
  },
  {
    path: "/hermes-backup/privacy",
    title: "Privacy Policy — Hermes Backup",
    text: "Google API Services User Data Policy",
    includesSiteImage: false,
  },
  {
    path: "/hermes-backup/terms",
    title: "Terms of Use — Hermes Backup",
    text: "Authorized use",
    includesSiteImage: false,
  },
];

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  return (await import(workerUrl.href)).default;
}

test("server-renders every public route with route-specific metadata", async () => {
  const worker = await loadWorker();

  for (const route of routes) {
    const response = await worker.fetch(
      new Request(`https://dustinshiers.dev${route.path}`, {
        headers: { accept: "text/html" },
      }),
      {
        ASSETS: {
          fetch: async () => new Response("Not found", { status: 404 }),
        },
      },
      {
        waitUntil() {},
        passThroughOnException() {},
      },
    );

    assert.equal(response.status, 200, route.path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    const html = await response.text();
    assert.match(html, new RegExp(`<title>${route.title}</title>`, "i"), route.path);
    assert.match(html, new RegExp(route.text, "i"), route.path);
    assert.equal(html.includes("og.png"), route.includesSiteImage, route.path);
    assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
  }
});
