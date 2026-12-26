import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function listFiles(dir) {
  const full = path.join(ROOT, dir);
  const results = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFiles(rel));
    } else {
      results.push(rel);
    }
  }
  return results;
}

test("H-01: GitHub Actions workflows pin SHAs, disable persist-credentials, and limit permissions", () => {
  for (const wf of [".github/workflows/ci.yml", ".github/workflows/dependency-updates.yml"]) {
    const content = readFile(wf);
    const usesMatches = [...content.matchAll(/^\s*uses:\s*(\S+)/gm)].map((m) => m[1]);
    assert.ok(usesMatches.length > 0, `${wf} should declare uses: steps`);
    for (const ref of usesMatches) {
      assert.match(
        ref,
        /^[^@]+@[0-9a-f]{40}$/,
        `${wf} action "${ref}" must be pinned to a 40-char commit SHA`
      );
    }
    assert.match(content, /persist-credentials:\s*false/, `${wf} must disable persist-credentials`);
    assert.match(content, /timeout-minutes:\s*\d+/, `${wf} must define timeout-minutes`);
    assert.match(content, /concurrency:/, `${wf} must define concurrency`);
  }

  const depsWf = readFile(".github/workflows/dependency-updates.yml");
  assert.match(depsWf, /^permissions:\s*\{\}/m, "dependency-updates.yml must default to empty permissions");
  assert.doesNotMatch(depsWf, /corepack use yarn@latest/, "must not pull floating yarn@latest");
});

test("H-02: No hardcoded dark-only zinc/white/amber text on themed error/not-found/skip surfaces", () => {
  for (const file of ["src/app/error.tsx", "src/app/not-found.tsx", "src/components/SkipLink.tsx"]) {
    const content = readFile(file);
    assert.doesNotMatch(content, /\b(text-white|text-zinc-100|text-zinc-400|bg-zinc-900|bg-zinc-100)\b/, `${file} must use semantic M3 tokens`);
  }
  for (const file of ["src/components/Hero.tsx", "src/components/ContactSection.tsx"]) {
    const content = readFile(file);
    assert.doesNotMatch(content, /\btext-amber-300\b/, `${file} must use var(--md-error) instead of text-amber-300`);
  }
});

test("H-03: next.config.ts preserves OWASP security headers and gates unsafe-eval/HSTS", () => {
  const nextConfig = readFile("next.config.ts");
  for (const required of [
    "Content-Security-Policy",
    "Strict-Transport-Security",
    "X-Frame-Options",
    "X-Content-Type-Options",
    "Referrer-Policy",
    "Cross-Origin-Opener-Policy",
    "Cross-Origin-Resource-Policy",
    "Permissions-Policy",
    "poweredByHeader: false",
  ]) {
    assert.ok(nextConfig.includes(required), `next.config.ts must include ${required}`);
  }
  assert.doesNotMatch(nextConfig, /img-src 'self' data: blob:/, "img-src should not allow unused blob:");
  assert.match(nextConfig, /isDev\s*\?\s*" 'unsafe-eval'"\s*:\s*""/, "'unsafe-eval' must remain dev-only");
});

test("H-04 & H-05: Seasonal OG/icon routes revalidate via ISR and seasonal.ts uses America/Bogota", () => {
  for (const route of ["src/app/icon.tsx", "src/app/apple-icon.tsx", "src/app/opengraph-image.tsx"]) {
    const content = readFile(route);
    assert.match(content, /export const revalidate\s*=\s*\d+;/, `${route} must export revalidate for ISR`);
  }
  const seasonal = readFile("src/config/seasonal.ts");
  assert.match(seasonal, /America\/Bogota/, "seasonal.ts must resolve dates in America/Bogota");
  assert.match(seasonal, /hasOwnProperty\.call/, "seasonal.ts must guard ?season= against prototype keys");
  assert.ok(seasonal.includes('background: "#0b0d12"'), "default seasonal background must match #0b0d12");

  const layout = readFile("src/app/layout.tsx");
  assert.match(layout, /dataset\.season/, "THEME_INIT_SCRIPT must initialize data-season before first paint");
});

test("H-06: Client-reachable site.ts does not import full package.json", () => {
  const site = readFile("src/config/site.ts");
  assert.doesNotMatch(site, /import .*package\.json/, "site.ts must not bundle package.json");
  assert.match(site, /NEXT_PUBLIC_APP_VERSION/, "site.ts should read NEXT_PUBLIC_APP_VERSION");
});

test("H-07 & H-09: Contexts use useSyncExternalStore and avoid duplicate queueMicrotask/aria-live", () => {
  for (const ctx of ["src/context/ThemeContext.tsx", "src/context/LanguageContext.tsx"]) {
    const content = readFile(ctx);
    assert.match(content, /useSyncExternalStore/, `${ctx} must use useSyncExternalStore`);
    assert.doesNotMatch(content, /queueMicrotask/, `${ctx} should not rely on uncancellable queueMicrotask`);
  }
  const themeSwitcher = readFile("src/components/ui/ThemeSwitcher.tsx");
  assert.doesNotMatch(themeSwitcher, /aria-live/, "ThemeSwitcher must not duplicate aria-live regions");
  assert.match(themeSwitcher, /min-h-\[44px\] min-w-\[44px\]/, "ThemeSwitcher mobile target must be >= 44px");

  const langSwitcher = readFile("src/components/ui/LanguageSwitcher.tsx");
  assert.match(langSwitcher, /min-h-\[44px\] min-w-\[44px\]/, "LanguageSwitcher mobile target must be >= 44px");

  const skills = readFile("src/components/SkillsSection.tsx");
  assert.match(skills, /hidden print:grid/, "SkillsSection must keep all categories for printing");
  assert.doesNotMatch(skills, /role="tablist"/, "SkillsSection filter chips must not declare incomplete tablist");
});

test("H-10: Tech icon matcher orders generic cloud fallback last and matches Cloudflare/Gemini", () => {
  const data = readFile("src/components/icons/tech-icons.data.ts");
  const cloudflareIdx = data.indexOf('key: "cloudflare"');
  const genericCloudIdx = data.indexOf('match: (n) => n.includes("cloud")');
  assert.ok(cloudflareIdx !== -1, "cloudflare matcher must exist");
  assert.ok(genericCloudIdx !== -1, "generic cloud fallback matcher must exist");
  assert.ok(cloudflareIdx < genericCloudIdx, "cloudflare matcher must precede generic cloud fallback");
  assert.ok(data.includes('key: "gemini"'), "gemini matcher must exist");
  assert.ok(data.includes('key: "algolia"'), "algolia matcher must exist");
  assert.ok(data.includes('key: "sendgrid"'), "sendgrid matcher must exist");
  assert.ok(data.includes('key: "formio"'), "formio matcher must exist");
});

test("H-12 & Security: All target=_blank links have rel=noopener noreferrer and no dead previews remain", () => {
  assert.equal(fs.existsSync(path.join(ROOT, "src/components/projects/previews")), false, "dead previews/ dir must stay removed");

  for (const file of listFiles("src")) {
    if (!/\.(ts|tsx)$/.test(file)) continue;
    const content = readFile(file);
    const blankCount = (content.match(/target="_blank"/g) || []).length;
    if (blankCount > 0) {
      const relMatches = content.match(/rel="[^"]*noopener[^"]*noreferrer[^"]*"/g) || [];
      assert.equal(
        relMatches.length,
        blankCount,
        `${file}: every target="_blank" must include rel="...noopener noreferrer"`
      );
    }
    assert.doesNotMatch(content, /projects\/previews/, `${file} must not import removed previews/`);
  }

  const globalError = readFile("src/app/global-error.tsx");
  assert.ok(globalError.includes("#0b0d12"), "global-error.tsx must use #0b0d12");
  assert.ok(globalError.includes("Unable to render"), "global-error.tsx must remain bilingual");

  const manifest = readFile("src/app/manifest.ts");
  assert.ok(manifest.includes('background_color: "#0b0d12"'), "manifest.ts must use #0b0d12");
});
