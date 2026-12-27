import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The local-only visual suite was removed together with the demo pages.
// Upstream demo-content suites that assume the theme's English demo content
// (Guide posts, friends/anime fixtures, WebP demo assets) are skipped on this
// Chinese personal-site fork; the site keeps its own adapted specs instead.
export const EXCLUDED_STYLE_SPECS = new Set([
	"anime-filters.spec.ts",
	"container-lists.spec.ts",
	"desktop-search.spec.ts",
	"display-settings.spec.ts",
	"image-fallback.spec.ts",
	"list-pagination.spec.ts",
	"mobile-search.spec.ts",
	"moments-encrypted.spec.ts",
	"music-full.spec.ts",
	"offline-fallback.spec.ts",
	"touch-targets.spec.ts",
]);

const ROOT = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
const SITE_TESTS = join(ROOT, "tests", "site");

export function listStyleRegressionSpecs(siteTestsDir = SITE_TESTS) {
	return readdirSync(siteTestsDir, { withFileTypes: true })
		.filter(
			(entry) =>
				entry.isFile() &&
				entry.name.endsWith(".spec.ts") &&
				!EXCLUDED_STYLE_SPECS.has(entry.name),
		)
		.map((entry) => entry.name)
		.sort();
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
	const specs = listStyleRegressionSpecs();
	if (specs.length === 0) {
		throw new Error("No style regression specs were discovered");
	}
	process.stdout.write(
		`${specs.map((name) => `tests/site/${name}`).join("\n")}\n`,
	);
}
