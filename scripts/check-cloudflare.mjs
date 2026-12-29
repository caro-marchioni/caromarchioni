// Read-only. Uses the caller's GitHub CLI login and never submits a contact form.
import { execFileSync } from "node:child_process";
import { hasExpectedLanguage } from "./page-language.mjs";

const target = process.argv[2];
const repo = "repos/caro-marchioni/caromarchioni";
const origin = "https://caromarchionireyes.com";

function github(endpoint, ...options) {
  return JSON.parse(execFileSync("gh", ["api", repo + endpoint, ...options], { encoding: "utf8" }));
}

async function probe(route) {
  const redirects = new Map([
    ["/services", "/#services"],
    ["/services/", "/#services"],
    ["/services.html", "/#services"],
    ["/es/services", "/es#services"],
    ["/es/services/", "/es#services"],
    ["/es/services.html", "/es#services"]
  ]);

  if (redirects.has(route)) {
    const response = await fetch(origin + route, {
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });

    const location = response.headers.get("Location");

    if (response.status !== 301 || !location ||
        new URL(location, origin).href !== origin + redirects.get(route)) {
      throw new Error("Unexpected redirect");
    }

    console.log(route, response.status, location, "OK");
    return;
  }

  const response = await fetch(origin + route, {
    redirect: "error",
    signal: AbortSignal.timeout(12000),
  });
  const body = await response.text();
  const canonical = body.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
  const valid = route === "/api/contact"
    ? response.status === 405 && JSON.parse(body).error === "Method not allowed"
    : response.status === 200 && hasExpectedLanguage(body, route) &&
      canonical && new URL(canonical).href === origin + route;
  if (!valid) throw new Error("Unexpected status or content (" + response.status + ")");
  console.log(route, response.status, "OK");
}

async function check() {
  const production = target === "main";
  if (!production && !/^[1-9]\d*$/.test(target)) {
    throw new Error("Usage: node scripts/check-cloudflare.mjs <PR-number|main>");
  }
  const sha = production ? github("/commits/main").sha : github("/pulls/" + target).head.sha;
  console.log(production ? "main" : "PR #" + target, sha);
  const runs = github("/commits/" + sha + "/check-runs?per_page=100", "--paginate", "--slurp")
    .flatMap(page => page.check_runs)
    .filter(run => run.head_sha === sha && run.app?.slug === "cloudflare-workers-and-pages"
      && run.name === "Workers Builds: caromarchionireyes")
    .sort((a, b) => b.id - a.id);
  const latest = runs[0];
  console.log("Cloudflare Workers:", latest?.conclusion ?? latest?.status ?? "unavailable", latest?.html_url ?? "");
  if (latest?.conclusion !== "success") {
    process.exitCode = ["failure", "timed_out", "action_required"].includes(latest?.conclusion) ? 1 : 2;
  }
  if (production) {
    console.log("Live routing checks (independent of build status)");
    const routes = [
      "/", "/es", "/about", "/es/about",
      "/contact", "/es/contact",
      "/services", "/services/", "/services.html",
      "/es/services", "/es/services/", "/es/services.html",
      "/api/contact"
    ];
    await Promise.all(routes.map(async route => {
      try {
        await probe(route);
      } catch (error) {
        console.error(route, error.message, error.cause?.message ?? "");
        process.exitCode = 1;
      }
    }));
  }
}

check().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
