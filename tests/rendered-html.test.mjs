import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  return readFile(new URL("../out/index.html", import.meta.url), "utf8");
}

test("renders the finished True Tones Tech homepage", async () => {
  const html = await render();
  assert.match(html, /<title>True Tones Tech \| Remote Tech Manager for Churches<\/title>/i);
  assert.match(html, /Bronsen Hartley, founder/);
  assert.match(html, /Pastor Kris Casey/);
  assert.doesNotMatch(html, /portrait placeholder/i);
  assert.match(html, /facebook.com\/profile.php\?id=61597767268810/);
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
  assert.match(html, /name="Church link"/);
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
  const email = "bronsen@truetonestech.com";
  assert.ok(html.includes(`href="mailto:${email}">${email}</a>`));
  assert.ok(html.includes(`"email":"mailto:${email}"`));
  assert.ok(html.includes(`action="https://formsubmit.co/${email}"`));
  assert.ok(source.includes("https://formsubmit.co/ajax/${contactEmail}"));
  assert.doesNotMatch(html, /@gmail\.com/i);
  assert.match(source, /aria-live="polite"/);
  assert.match(source, /status === "success"/);
  assert.match(source, /status === "error"/);
});

test("monthly plans lead the page and AV is quoted separately", async () => {
  const html = (await render()).split("</main>")[0];
  const start = html.indexOf('id="plans"');
  const av = html.indexOf('id="av"');
  assert.ok(start > 0 && av > start);
  const plans = html.slice(start, av);
  assert.match(plans, /Website Care[\s\S]*?\$200/);
  assert.match(plans, /Website \+ Outreach[\s\S]*?\$350/);
  assert.match(plans, /pays Facebook directly/);
  assert.match(plans, /newsletter/);
  assert.match(plans, /Third-party hosting and domain fees are separate/);
  assert.match(plans, /Compare my current costs/);
  assert.match(html.slice(av), /day rate depends on the work/);
  for (const service of ["Website Care","Website + Outreach","New website or redesign","Website cost &amp; hosting review","On-site AV installation &amp; integration","Audio engineering / room tuning","Sound system installation"]) {
    assert.ok(html.includes("<option>" + service + "</option>"), service);
  }
  for (const [,target] of html.matchAll(/href="#([\w-]+)"/g)) {
    assert.ok(html.includes('id="' + target + '"'), target);
  }
});
