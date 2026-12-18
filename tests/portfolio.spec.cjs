const { test, expect } = require("@playwright/test");

test("English browser is redirected to the English homepage", async ({ browser }) => {
  const context = await browser.newContext({ locale: "en-US" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "en_US");
  await context.close();
});

test("French browser stays on / and English can be explicitly requested", async ({ browser }) => {
  const context = await browser.newContext({ locale: "fr-FR" });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await page.goto("/en/blog");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/blog$/);
  await context.close();
});

test("Explicit language preference is not overridden by browser locale", async ({ browser }) => {
  const context = await browser.newContext({ locale: "en-US" });
  await context.addCookies([{
    name: "locale_preference", value: "fr",
    url: "http://127.0.0.1:4100/",
  }]);
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await context.close();
});

test("Blog pagination normalizes invalid pages without changing language", async ({ page }) => {
  await page.goto("/en/blog?page=0");
  await expect(page).toHaveURL(/\/en\/blog$/);
  await page.goto("/en/blog?page=9999");
  await expect(page).toHaveURL(/\/en\/blog\?page=\d+$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/blog\?page=\d+/);
});

test("Translated article metadata includes language alternate and schema", async ({ page }) => {
  await page.goto("/en/blog/mon-experience-chez-vigilus");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/en\/blog\/mon-experience-chez-vigilus$/);
  await expect(page.locator('link[hreflang="fr"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "en_US");
});

test("RSS respects the requested locale and contains valid feed metadata", async ({ request }) => {
  for (const [path, language] of [["/rss", "fr-SN"], ["/en/rss", "en-US"]]) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/rss+xml");
    const xml = await response.text();
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain(`<language>${language}</language>`);
    expect(xml).toContain("<guid isPermaLink=");
    expect(xml).not.toContain("<description>undefined</description>");
  }
});

test("Contact API rejects malformed submissions and unsafe origins", async ({ request }) => {
  const invalid = await request.post("/api/contact", {
    data: { name: "X", email: "invalid", subject: "a", message: "b", captchaToken: "x" },
  });
  expect(invalid.status()).toBe(400);
  const foreign = await request.post("/api/contact", {
    headers: { origin: "https://invalid.example" },
    data: {},
  });
  expect(foreign.status()).toBe(403);
});

test("Security response headers are enabled", async ({ request }) => {
  const response = await request.get("/en/blog");
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response.headers()["x-frame-options"]).toBe("DENY");
  expect(response.headers()["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});

test("Digital marketing category and article tables work in both languages on mobile", async ({ browser }) => {
  for (const [locale, prefix, label, title] of [
    ["fr-FR", "", "Marketing digital", "Pourquoi personne ne visite votre site web"],
    ["en-US", "/en", "Digital marketing", "Why nobody visits your website"],
  ]) {
    const context = await browser.newContext({ locale, viewport: { width: 375, height: 812 } });
    const page = await context.newPage();
    await page.goto(prefix + "/blog?category=digital-marketing");
    await expect(page.getByRole("button", { name: label, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await page.goto(prefix + "/blog/pourquoi-personne-ne-visite-votre-site-web");
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.locator("article header")).toContainText(label);
    const table = page.locator("article").getByRole("table");
    await expect(table).toHaveCount(1);
    await expect(table.getByRole("row")).toHaveCount(8);
    await expect(table.getByRole("columnheader")).toHaveCount(2);
    await expect(table.getByRole("link", { name: "Google Search Console", exact: true })).toBeVisible();
    const wrapper = page.locator('[data-slot="editorial-table-container"]');
    await expect(wrapper).toBeVisible();
    await expect(wrapper).toHaveCSS("overflow-x", "auto");
    expect(await wrapper.evaluate(el => el.getBoundingClientRect().right <= window.innerWidth + 1)).toBeTruthy();
    await context.close();
  }
});

test("PI CARNET and KUMBA projects have bilingual cards and detail pages", async ({ browser }) => {
  const projects = [
    ["pi-carnet", "PI CARNET", "https://pi-carnet.ndiagandiaye.com/"],
    ["kumba-annuaire", "KUMBA Annuaire", "https://annuaire.kumba.media/"],
    ["kumba-jobs", "KUMBA Jobs", "https://jobs.kumba.media/"],
    ["kumba-marches", "KUMBA Marchés", "https://marches.kumba.media/"],
  ];

  for (const [locale, prefix, searchLabel] of [
    ["fr-FR", "", "Rechercher un projet"],
    ["en-US", "/en", "Search projects"],
  ]) {
    const context = await browser.newContext({ locale, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto(prefix + "/projects");
    const search = page.getByRole("searchbox", { name: searchLabel });
    for (const [slug, title] of projects) {
      await search.fill(title);
      await expect(page.locator(`a[href="${prefix}/projects/${slug}"]`)).toHaveCount(1);
    }
    for (const [slug, title, url] of projects) {
      const response = await page.goto(`${prefix}/projects/${slug}`);
      expect(response.ok()).toBeTruthy();
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page.locator(`a[href="${url}"]`).first()).toBeVisible();
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content", new RegExp(`/projects/covers/${slug}\\.webp$`)
      );
      const image = await context.request.get(`/projects/covers/${slug}.webp`);
      expect(image.ok()).toBeTruthy();
    }
    await context.close();
  }
});
