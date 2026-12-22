import fs from "node:fs";
import path from "node:path";

const ISSUES = [
  {
    title: "applyDiscountPercent adds discount instead of subtracting it",
    body: "In `src/pricing.ts`, `applyDiscountPercent` adds `percent` to the subtotal instead of subtracting it. Fix the formula and remove the `any` parameter type so `tests/pricing.test.ts` passes.",
    labels: ["bug", "critical"],
  },
  {
    title: "calculateCartTotal ignores item quantity",
    body: "In `src/cart.ts`, `calculateCartTotal` adds `item.priceCents` once instead of multiplying by `item.quantity`. Fix it so `tests/cart.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "isCouponExpired comparison is inverted",
    body: "In `src/coupon.ts`, future coupons are reported as expired and past coupons as active. Fix `isCouponExpired` so `tests/coupon.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "reserveStock permits negative stock instead of throwing",
    body: "In `src/inventory.ts`, `reserveStock` allows overselling when `requested > available`. Throw an Error mentioning insufficient stock so `tests/inventory.test.ts` passes.",
    labels: ["bug", "critical"],
  },
  {
    title: "calculateShippingCents charges shipping at exact free-shipping threshold",
    body: "In `src/shipping.ts`, orders equal to `freeThresholdCents` still pay shipping (`>` instead of `>=`). Fix it so `tests/shipping.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "calculateTaxCents charges 10x too much tax",
    body: "In `src/tax.ts`, `ratePercent` is divided by `10` instead of `100`. Fix it so `tests/tax.test.ts` passes.",
    labels: ["bug", "critical"],
  },
  {
    title: "paginate skips page 1 items due to 0-index offset bug",
    body: "In `src/pagination.ts`, `paginate(items, 1, 2)` starts at index 2 instead of 0. Fix the offset calculation so `tests/pagination.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "isValidEmail rejects valid plus-tagged emails",
    body: "In `src/validator.ts`, emails like `alex+alerts@sub.example.co` fail validation, and `parseUserSettings` has an empty catch block. Fix both so `tests/validator.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "isRateLimited allows one extra request past maxRequests",
    body: "In `src/rate-limiter.ts`, `isRateLimited(5, 5)` returns `false`. Fix the boundary check so `tests/rate-limiter.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "slugifyTitle does not lowercase or replace spaces with hyphens",
    body: "In `src/slugify.ts`, `slugifyTitle` keeps uppercase letters and spaces. Fix it so `tests/slugify.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "formatUsd omits leading zero on single-digit cents",
    body: "In `src/currency.ts`, `formatUsd(105)` returns `$1.5` instead of `$1.05`. Fix it so `tests/currency.test.ts` passes.",
    labels: ["bug"],
  },
  {
    title: "computeBackoffMs shrinks instead of growing exponentially",
    body: "In `src/retry.ts`, `computeBackoffMs` divides by `attempt` instead of using `baseMs * 2 ** (attempt - 1)`. Fix it so `tests/retry.test.ts` passes.",
    labels: ["bug"],
  },
];

function loadParentEnv() {
  const envPath = path.resolve(process.cwd(), "../../.env");
  if (!fs.existsSync(envPath)) {
    return;
  }
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx <= 0) continue;
    const key = trimmed.slice(0, idx).trim();
    const val = trimmed.slice(idx + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadParentEnv();
  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!repo || !token) {
    console.error("Set GITHUB_REPO=owner/repo and GITHUB_TOKEN=... first (or in night_shift/.env).");
    process.exit(1);
  }

  for (const issue of ISSUES) {
    const res = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(issue),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`Failed creating "${issue.title}": ${res.status} ${text}`);
      process.exit(1);
    }
    const created = await res.json();
    console.log(`Created Issue #${created.number}: ${created.title}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
