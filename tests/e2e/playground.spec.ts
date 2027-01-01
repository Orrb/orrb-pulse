import { test, expect as baseExpect } from "@playwright/test";
const expect = baseExpect.configure({ timeout: 15000 });
test.setTimeout(60000);
test("mobile ride disclosure, price and privacy", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(
    "/iframe.html?id=rides-rideoffercard--example-4&viewMode=story",
  );
  await expect(page.getByText("Cyber Towers · Gate 2")).toBeVisible();
  await page.getByRole("button", { name: "View ride details" }).click();
  await expect(page.getByText("Total contribution")).toBeVisible();
  await page.getByRole("button", { name: "Increase Seats" }).click();
  await expect(
    page.getByRole("button", { name: /Book ride.*240/ }),
  ).toBeVisible();
  await page
    .getByRole("checkbox", { name: "Show opted-in travel preference" })
    .click();
  await expect(page.getByText("Quiet commute preferred.")).toBeVisible();
  await page.getByRole("button", { name: "Hide ride details" }).click();
  await expect(page.getByText("Total contribution")).toHaveCount(0);
  await page.screenshot({
    path: "test-results/ride-card-mobile.png",
    fullPage: true,
  });
  expect(errors).toEqual([]);
});
test("white manager and component docs preserve deep links without source files", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/?path=/docs/molecules-display-accordion--docs");
  const docs = page.frameLocator("#storybook-preview-iframe");
  await expect(
    docs.getByRole("heading", { name: "Accordion", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("ORRB / Pulse", { exact: true })).toBeVisible();
  await docs.getByRole("switch", { name: "Show code" }).first().click();
  await expect(docs.getByRole("button", { name: "Copy code" })).toBeVisible();
  await expect(
    docs.getByRole("columnheader", { name: "Name", exact: true }),
  ).toBeVisible();
  await expect(
    docs.getByRole("columnheader", { name: "Description", exact: true }),
  ).toBeVisible();
  await expect(
    docs.getByRole("columnheader", { name: "Default", exact: true }),
  ).toBeVisible();
  await expect(
    docs.getByRole("columnheader", { name: "Control", exact: true }),
  ).toBeVisible();
  await expect(
    docs.getByText("Implementation source", { exact: true }),
  ).toHaveCount(0);
  const response = await request.get(
    "/components/molecules-display-accordion.json",
  );
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).not.toHaveProperty("files");
  expect(
    (
      await request.get("/source/packages__pulse__src__components__display.tsx")
    ).status(),
  ).toBe(404);
  expect(errors).toEqual([]);
});

test("accordion Docs controls update preview and code, reset defaults", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/?path=/docs/molecules-display-accordion--docs");
  const docs = page.frameLocator("#storybook-preview-iframe");
  const title = docs
    .getByRole("row")
    .filter({ hasText: "Visible heading of the disclosure." })
    .getByRole("textbox");
  await expect(title).toHaveValue("Ride details");
  await title.fill("Updated pickup");
  await docs.getByRole("switch", { name: "Show code" }).first().click();
  await expect(
    docs.getByRole("button", { name: "Updated pickup" }),
  ).toBeVisible();
  await expect(
    docs.locator("pre.prismjs").filter({ hasText: 'title="Updated pickup"' }),
  ).toBeVisible();
  await docs.getByRole("button", { name: "Reset controls" }).click();
  await expect(title).toHaveValue("Ride details");
  await expect(
    docs.getByRole("button", { name: "Ride details" }),
  ).toBeVisible();
  await docs.getByRole("button", { name: "Ride details" }).click();
  await expect(
    docs.getByRole("button", { name: "Ride details" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.screenshot({
    path: "test-results/component-docs.png",
    fullPage: true,
  });
});

test("button Docs display usage and mount variant only when opened", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?path=/docs/atoms-actions-button--docs");
  const docs = page.frameLocator("#storybook-preview-iframe");
  await expect(
    docs.getByRole("button", { name: "Book Ride", exact: true }),
  ).toBeVisible();
  await docs.getByText("Show code", { exact: true }).first().click();
  await expect(docs.getByRole("button", { name: "Copy code" })).toBeVisible();
  await docs.getByText("Hide code", { exact: true }).click();
  await expect(
    docs.getByText("Show code", { exact: true }).first(),
  ).toBeVisible();
  const variant = docs
    .locator("details")
    .filter({ has: docs.locator("summary", { hasText: /^Loading on$/ }) });
  await expect(variant).not.toHaveAttribute("open", "");
  await variant.locator("summary").click();
  await expect(variant).toHaveAttribute("open", "");
  await expect(variant.getByText("Show code", { exact: true })).toBeVisible();
});

test("motion: hold to delete rejects tap and accepts deliberate hold", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=foundations-motion-interaction-examples--hold-to-delete&viewMode=story",
  );
  const hold = page.getByRole("button", { name: "Hold to delete" });
  await expect(hold).toBeVisible();
  await hold.click();
  await expect(
    page.getByRole("button", { name: "Restore example" }),
  ).toHaveCount(0);
  await hold.click({ delay: 900 });
  await expect(
    page.getByRole("button", { name: "Restore example" }),
  ).toBeVisible();
});

test("motion: anchored menu and search unroll support mobile input", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=foundations-motion-interaction-examples--menu-from-button&viewMode=story",
  );
  const menu = page.getByRole("button", { name: "Ride actions" });
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.getByRole("button", { name: "Save ride" }).click();
  await expect(page.getByText("Ride saved")).toBeVisible();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.goto(
    "/iframe.html?id=foundations-motion-interaction-examples--search-unroll&viewMode=story",
  );
  await page.getByRole("button", { name: "Search" }).click();
  await page.getByRole("textbox", { name: "Search" }).fill("Cyber");
  await expect(page.getByRole("textbox", { name: "Search" })).toHaveValue(
    "Cyber",
  );
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByRole("textbox", { name: "Search" })).toHaveValue("");
});

test("motion: skeleton handoff and button progress reach loaded states", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=foundations-motion-interaction-examples--skeleton-handoff&viewMode=story",
  );
  await expect(page.getByText("Cyber Towers → Gachibowli")).toHaveCount(0);
  await page.getByRole("button", { name: "Show loaded ride" }).click();
  await expect(page.getByText("Cyber Towers → Gachibowli")).toBeVisible();
  await page.goto(
    "/iframe.html?id=foundations-motion-interaction-examples--button-to-progress&viewMode=story",
  );
  await page.getByRole("button", { name: "Book Ride" }).click();
  await expect(page.getByRole("button", { name: "Book Ride" })).toBeDisabled();
  await page.getByRole("button", { name: "Advance progress" }).click();
  await expect(page.getByText("25%", { exact: true })).toBeVisible();
});
