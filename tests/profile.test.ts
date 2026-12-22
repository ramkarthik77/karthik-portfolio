import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { profile, filterCaseStudies } from "../src/data/profile.ts";
import { destinations } from "../src/world/config.ts";

test("approved identity, experience and contact preferences", () => {
  assert.equal(profile.name, "Karthik Guduri");
  assert.equal(profile.role, "Enterprise Platform Architect | Engineering & Innovation");
  assert.deepEqual(profile.stats.map(s => s.value), ["16+", "5", "8", "7"]);
  assert.equal(profile.location, "United States");
  assert.ok(!("email" in profile));
  assert.equal(profile.resumeNote, "Résumé available upon request via LinkedIn.");
  assert.deepEqual(profile.education.map(e => e.place), ["University of Central Missouri", "Jawaharlal Nehru Technological University Kakinada (JNTUK)"]);
});

test("all eight enterprise case studies tell a distinct complete story", () => {
  assert.equal(profile.work.length, 8);
  assert.equal(new Set(profile.work.map(entry => entry.title)).size, 8);
  for (const entry of profile.work) {
    for (const field of [entry.body, entry.decision, entry.outcome]) assert.ok(field.trim().length > 30);
    assert.ok(entry.stack.length > 0);
  }
  assert.deepEqual(["All", "Healthcare", "Finance", "Telecom"].map(i => filterCaseStudies(i as Parameters<typeof filterCaseStudies>[0]).length), [8, 3, 1, 4]);
  assert.deepEqual(profile.work.filter(c => c.url).map(c => c.url), ["https://my.t-mobile.com/", "https://www.t-mobile.com/business"]);
});

test("research initiatives are anonymized and only public learning initiative is linked", () => {
  assert.deepEqual(profile.products.map(p => p.title), [
    "Intelligent Migration Engineering", "Agentic Engineering Systems", "Generative Engine Optimization",
    "AI-Driven Security Research", "Edge-Native Computing", "Next-Generation Content Engineering", "Tomorrow AI Land"
  ]);
  assert.deepEqual(profile.products.filter(p => p.url).map(p => p.url), ["https://www.tomorrowailand.us/"]);
  for (const product of profile.products) {
    assert.ok(product.status);
    assert.equal(product.stages.length, 4);
    if (!product.url) assert.match(product.status, /Research|Experimental|In development|Concept research/i);
  }
});

test("career covers five organizations and all four telecom platforms", () => {
  assert.equal(profile.career.length, 5);
  assert.equal(new Set(profile.career.map(c => c.company)).size, 5);
  assert.deepEqual(profile.telecomDomains.map(d => d.name), ["Web", "Care", "Retail"]);
  assert.equal(profile.telecomDomains.flatMap(d => d.platforms).length, 4);
});

test("architecture, leadership and future research model completeness", () => {
  assert.equal(profile.whatIDo.length, 10);
  for (const capability of profile.whatIDo) {
    assert.equal(capability.flow.length, 3);
    assert.ok(capability.tags.length);
  }
  assert.equal(profile.technologyGroups.length, 9);
  assert.equal(profile.leadership.length, 6);
  assert.deepEqual(profile.leadershipFramework.map(s => s.title), ["Discover", "Architect", "Align", "Execute", "Validate", "Evolve"]);
  assert.equal(profile.researchAreas.length, 6);
  assert.equal(profile.roadmap.length, 4);
  assert.equal(profile.researchAreas.find(a => a.title === "Quantum Computing")?.status, "Learning and research");
});

test("track keeps five stable destinations and architecture studio", () => {
  assert.equal(destinations.length, 5);
  assert.deepEqual(destinations.map(d => d.id), ["garage", "career", "lab", "gallery", "contact"]);
  assert.equal(destinations[3].name, "Architecture studio");
});

// Scan public-facing text sources, not the Git history or test definitions.
test("public content excludes confidential names, personal contact and internal metrics", () => {
  const forbidden = /mailto:|[\w.+-]+@(?:gmail|outlook|yahoo|hotmail)\.com|\b\d+\+\s+(?:AEM\s+)?sites|\b\d+[- ]month/i;
  const paths = ["index.html", "vite.config.ts", ...readdirSync("src", { recursive: true })
    .filter(p => typeof p === "string" && /\.(ts|tsx|js|css)$/.test(p))
    .map(p => "src/" + p)];
  for (const path of paths) assert.doesNotMatch(readFileSync(path, "utf8"), forbidden, path);
});
