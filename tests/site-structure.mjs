import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { siteConfig, getConfigValue } from "../assets/js/config.js";

assert.equal(getConfigValue("site.visual"), "visual.html");
assert.equal(getConfigValue("social.telegram"), null);
assert.ok(Object.isFrozen(siteConfig));

for (const page of ["index.html", "sound.html", "visual.html", "automation.html"]) {
  const html = readFileSync(new URL(`../${page}`, import.meta.url), "utf8");
  assert.match(html, /<main(?:\s|>)/, `${page} needs a main element`);
  assert.match(html, /assets\/css\/tokens\.css/, `${page} needs shared tokens`);
  assert.match(html, /assets\/js\/core\.js/, `${page} needs shared initialization`);
}

for (const page of ["sound.html", "visual.html", "automation.html"]) {
  const html = readFileSync(new URL(`../${page}`, import.meta.url), "utf8");
  assert.match(html, /id="work-example"/, `${page} needs a work example section`);
  assert.match(html, /youtube-nocookie\.com\/embed\//, `${page} needs a privacy-enhanced YouTube embed`);
  assert.match(html, /data-link="social\.youtube"/, `${page} needs a centrally configured portfolio link`);
}

const root = new URL("../", import.meta.url);
const publicSources = [];
function collect(directory) {
  for (const entry of readdirSync(new URL(directory, root), { withFileTypes: true })) {
    const path = `${directory}${entry.name}`;
    if (entry.isDirectory() && !entry.name.startsWith(".") && !["node_modules", "docs", "lead-engine", "tests", "scripts"].includes(entry.name)) collect(`${path}/`);
    else if (entry.isFile() && /\.(?:html|js|css|svg)$/.test(path)) publicSources.push(path);
  }
}
collect("");
for (const path of publicSources) {
  const source = readFileSync(new URL(path, root), "utf8");
  assert.doesNotMatch(source, /[\u0400-\u04ff]/u, `${path} must have English public copy`);
  if (path.endsWith(".html")) {
    assert.match(source, /<html\s+lang="en"/, `${path} must declare English`);
    assert.doesNotMatch(source, /(?:src|href)=["']http:\/\//i, `${path} must not load assets over HTTP`);
  }
}

const aiPage = readFileSync(new URL("automation.html", root), "utf8");
for (const [, preset] of aiPage.matchAll(/data-ai-preset="([^"]+)"/g)) {
  assert.ok(aiPage.includes(`data-value="${preset}"`), `Missing choice for preset ${preset}`);
}
const legacyEnglish = readFileSync(new URL("index-en.html", root), "utf8");
assert.match(legacyEnglish, /http-equiv="refresh" content="0;url=\/"/);
assert.doesNotMatch(legacyEnglish, /Clockwork|class="lang-btn"/i);

console.log("Site structure and English public-copy checks passed.");
