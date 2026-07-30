import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  return readFile(new URL("../out/index.html", import.meta.url), "utf8");
}

test("renders the finished True Tones Tech homepage", async () => {
  const html = await render();
  assert.match(
    html,
    /<title>True Tones Tech \| Church Technology That Supports Ministry<\/title>/i,
  );
  assert.match(html, /Helping churches be/);
  assert.match(html, /seen, heard/);
  assert.match(html, /Church Websites/);
  assert.match(html, /Bronsen Hartley, servant \/ founder/);
  assert.match(html, /Pastor Kris Casey/);
  assert.match(html, /application\/ld\+json/i);
  assert.match(html, /"@type":"Organization"/);
  assert.match(html, /"name":"True Tones Tech"/);
  assert.match(html, /"telephone":"\+1-207-217-5724"/);
  assert.doesNotMatch(html, /codex-preview|Building your site|taking shape/i);
});

test("publishes search-engine discovery files", async () => {
  const robots = await readFile(
    new URL("../out/robots.txt", import.meta.url),
    "utf8",
  );
  const sitemap = await readFile(
    new URL("../out/sitemap.xml", import.meta.url),
    "utf8",
  );

  assert.match(robots, /User-Agent: \*/i);
  assert.match(robots, /Allow: \//i);
  assert.match(
    robots,
    /Sitemap: https:\/\/truetonestech\.com\/sitemap\.xml/i,
  );
  assert.match(sitemap, /<loc>https:\/\/truetonestech\.com\/<\/loc>/i);
});

test("renders a complete and accessible contact form", async () => {
  const html = await render();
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
