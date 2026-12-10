import { expect, test } from "@playwright/test";

test("hero shows the title and the explore link jumps to the projects", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kolod");
  await page.getByRole("link", { name: /explore/ }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeInViewport();
});

test("project grid groups live, private and in-development projects", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#projects article");
  await expect(cards).toHaveCount(19);

  const live = page.getByRole("region", { name: "Live" });
  await expect(live.locator("article")).toHaveCount(8);
  const landLab = cards.filter({ hasText: "Land Lab" });
  await expect(landLab.getByRole("link", { name: "View project" })).toHaveAttribute("href", "https://land.ikolodiy.com/");
  const games = cards.filter({ hasText: "Battleship, Words" });
  await expect(games.getByRole("link", { name: "View project" })).toHaveAttribute("href", "https://games.ikolodiy.com/");

  const perekur = cards.filter({ hasText: "Perekur" });
  await expect(perekur.getByText("Private")).toBeVisible();
  await expect(perekur.getByRole("link")).toHaveCount(0);

  const roads = cards.filter({ hasText: "Roads Quality" });
  await expect(roads.getByText("Soon")).toBeVisible();
  await expect(roads.getByText("In development")).toBeVisible();
  await expect(roads.getByRole("link")).toHaveCount(0);

  await expect(cards.filter({ hasText: "Air Quality" }).first()).toContainText("Headache Weather");
});

test("every poster and hover loop is served", async ({ page, request }) => {
  await page.goto("/");
  const sources = await page.locator("#projects img, #projects video").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("src") ?? "")
  );
  expect(sources.length).toBeGreaterThan(19);
  for (const src of sources) {
    const response = await request.get(src);
    expect(response.status(), src).toBe(200);
  }
});

test("a hovered card plays its loop", async ({ page, isMobile }) => {
  test.skip(isMobile, "touch devices play the loop when the card is on screen");
  await page.goto("/#projects");
  const card = page.locator("#projects article").filter({ hasText: "Rodoteka" });
  await card.hover();
  await expect.poll(() => card.locator("video").evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0)).toBe(true);
});

test("crawler files are served", async ({ request }) => {
  for (const file of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest"]) {
    const response = await request.get(file);
    expect(response.status(), file).toBe(200);
  }
});

test("home page links to itself and publishes Organization structured data", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Kolod Code home" })).toHaveAttribute("href", "/");

  const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
  const organization = jsonLd["@graph"].find((node: { "@type": string }) => node["@type"] === "Organization");
  expect(organization).toMatchObject({ name: "Kolod Code", url: "https://code.ikolodiy.com" });
  expect(organization.logo.url).toBe("https://code.ikolodiy.com/icons/icon-512.png");
});
