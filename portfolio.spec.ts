import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const expectedProjects = [
  {
    name: "Luxury Massage & Spa",
    url: "https://aguad246-oss.github.io/msag2/",
  },
  {
    name: "كوكب الخدمات",
    url: "https://aguad246-oss.github.io/kokb-alkadmat/",
  },
  { name: "Massage & Relax", url: "https://aguad246-oss.github.io/msaag/" },
];

test("only the requested sections and three authentic projects are present", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle("Aghiad | أغيد - ملف الأعمال");
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("main > section")).toHaveCount(3);
  await expect(page.locator("h1")).toHaveText("Aghiad.");
  await expect(page.locator(".project-card")).toHaveCount(3);
  await expect(page.locator("body")).not.toContainText(
    /مهارات|شهادات|مبرمج محترف|سنوات من الخبرة/,
  );
  await expect(
    page.locator('a[href^="mailto:"], a[href^="tel:"], form'),
  ).toHaveCount(0);

  for (const [index, project] of expectedProjects.entries()) {
    const card = page.locator(".project-card").nth(index);
    await expect(card.locator("h3")).toHaveText(project.name);
    await expect(card).toHaveAttribute("href", project.url);
    await expect(card).toHaveAttribute("target", "_blank");
    await expect(card).toHaveAttribute("rel", "noopener noreferrer");
    await card.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        card
          .locator("img")
          .evaluate(
            (image: HTMLImageElement) =>
              image.complete && image.naturalWidth > 0,
          ),
      )
      .toBe(true);
  }
  expect(errors).toEqual([]);
});

test("desktop navigation, calls to action and back-to-top work", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "استكشف مشاريعي", exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.locator('.desktop-nav a[href="#projects"]'),
  ).toHaveAttribute("aria-current", "location");
  await page.getByRole("link", { name: "العودة للأعلى", exact: true }).click();
  await expect(page).toHaveURL(/#home$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.getByRole("link", { name: "تعرّف عليّ", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator('.desktop-nav a[href="#about"]')).toHaveAttribute(
    "aria-current",
    "location",
  );
});

test("mobile menu opens, navigates and closes with escape or backdrop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".menu-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator(".mobile-nav")).toBeVisible();
  await page.locator('.mobile-nav a[href="#projects"]').click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".mobile-nav")).toHaveCount(0);
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.locator(".menu-backdrop").click({ position: { x: 20, y: 600 } });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

for (const [index, project] of expectedProjects.entries()) {
  test(`project ${index + 1} opens its unchanged live URL`, async ({
    page,
  }) => {
    await page.goto("/");
    const opened = page.waitForEvent("popup");
    await page.locator(".project-card").nth(index).click();
    const popup = await opened;
    await popup.waitForLoadState("domcontentloaded");
    expect(popup.url()).toBe(project.url);
    expect(await popup.title()).toContain(project.name);
    await popup.close();
  });
}

test("responsive layouts have no horizontal overflow", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 520, 768, 820, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(100);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator(".project-card")).toHaveCount(3);
  }
});

test("keyboard users can skip navigation and motion preferences are respected", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("desktop and mobile menu pass WCAG A and AA automated checks", async ({
  page,
}) => {
  await page.goto("/");
  for (const target of [
    "#about-heading",
    "#projects-heading",
    ".projects-grid",
  ])
    await page.locator(target).scrollIntoViewIfNeeded();
  let audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.locator(".menu-toggle").click();
  audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(audit.violations).toEqual([]);
});
