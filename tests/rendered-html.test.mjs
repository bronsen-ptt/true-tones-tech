import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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
}

test("renders the finished True Tones Tech homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>True Tones Tech \| Church Technology That Supports Ministry<\/title>/i,
  );
  assert.match(html, /Helping churches be/);
  assert.match(html, /seen, heard/);
  assert.match(html, /Church Websites/);
  assert.match(html, /Bronsen Hartley, servant \/ founder/);
  assert.match(html, /Pastor Kris Casey/);
  assert.doesNotMatch(html, /codex-preview|Building your site|taking shape/i);
});

test("renders a complete and accessible contact form", async () => {
  const response = await render();
  const html = await response.text();
  const source = await readFile(
    new URL("../app/contact-form.tsx", import.meta.url),
    "utf8",
  );

  assert.match(html, /<form[^>]*class="contact-form"/i);
  assert.match(html, /Request church technology help/);
  assert.match(html, /name="Name"/);
  assert.match(html, /name="Church or organization"/);
  assert.match(html, /<input(?=[^>]*name="email")(?=[^>]*required)[^>]*>/i);
  assert.match(
    html,
    /<select(?=[^>]*name="Service needed")(?=[^>]*required)[^>]*>/i,
  );
  assert.match(
    html,
    /<textarea(?=[^>]*name="Message")(?=[^>]*required)[^>]*>/i,
  );
  assert.match(
    html,
    /<input(?=[^>]*name="Permission to contact")(?=[^>]*required)[^>]*>/i,
  );
  assert.match(html, /name="_honey"/);
  assert.match(html, /type="submit"/);
  assert.match(source, /formsubmit\.co\/ajax\/bronsendh@gmail\.com/);
  assert.match(source, /aria-live="polite"/);
  assert.match(source, /status === "success"/);
  assert.match(source, /status === "error"/);
});
