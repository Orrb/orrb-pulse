import { test, expect as baseExpect, type Page } from "@playwright/test";
const expect = baseExpect.configure({ timeout: 15000 });
test.setTimeout(60000);
test.use({ viewport: { width: 1440, height: 1000 } });
const openDocs = async (page: Page, id: string) => {
  await page.goto(`/?path=/docs/${id}--docs`);
  return page.frameLocator("#storybook-preview-iframe");
};

test("icons are a top-level category beside atoms", async ({ page }) => {
  await openDocs(page, "atoms-reference-icons-iconcatalogue");
  const tree = page.locator("#storybook-explorer-tree");
  await expect(tree.getByText("Icons", { exact: true })).toBeVisible();
  await expect(tree.getByText("Icon Gallery", { exact: true })).toBeVisible();
  await expect(tree.getByText("Atoms", { exact: true })).toBeAttached();
});

test("code starts collapsed, stays collapsed on edits, and tracks props", async ({
  page,
}) => {
  const docs = await openDocs(page, "atoms-actions-button");
  const show = docs.getByRole("switch", { name: "Show code" }).first();
  await expect(show).toBeVisible();
  await expect(docs.locator("pre.prismjs")).toHaveCount(0);
  await docs.locator('[id$="playground-size"]').selectOption("lg");
  await expect(docs.locator("pre.prismjs")).toHaveCount(0);
  await show.click();
  const code = docs.locator("pre.prismjs").first();
  await expect(code).toContainText('size="lg"');
  await expect(code).toContainText('from "@orrb/pulse"');
  await docs.locator('[id$="playground-startIcon"]').selectOption("search");
  await expect(code).toContainText('startIcon={<Icon name="search" />}');
  await expect(code).toContainText('from "@orrb/pulse-icons"');
  await docs.getByRole("switch", { name: "Hide code" }).first().click();
  await expect(docs.locator("pre.prismjs")).toHaveCount(0);
});

test("avatar resizes immediately from Controls and resets", async ({
  page,
}) => {
  const docs = await openDocs(page, "molecules-display-avatar");
  const avatar = docs.getByRole("img", { name: "Ananya Rao" }).first();
  await expect(avatar).toHaveCSS("width", "72px");
  await docs.locator('[id$="playground-size"]').selectOption("small");
  await expect(avatar).toHaveCSS("width", "36px");
  await docs.getByRole("button", { name: "Reset controls" }).click();
  await expect(avatar).toHaveCSS("width", "72px");
});

test("switch and its control stay in step in both directions", async ({
  page,
}) => {
  const docs = await openDocs(page, "molecules-inputs-switch");
  const preview = docs.getByRole("switch", { name: "Ride reminders" }).first();
  const control = docs.locator('[id$="playground-checked"]');
  await expect(preview).toHaveAttribute("aria-checked", "false");
  await preview.click();
  await expect(preview).toHaveAttribute("aria-checked", "true");
  await expect(control).toBeChecked();
  await control.evaluate((e: HTMLInputElement) => e.click());
  await expect(preview).toHaveAttribute("aria-checked", "false");
});

test("typing in a field preview is not lost while Controls catch up", async ({
  page,
}) => {
  const docs = await openDocs(page, "molecules-inputs-textinput");
  const input = docs.getByRole("textbox", { name: "Pickup location" }).first();
  await input.fill("");
  await input.pressSequentially("Gachibowli main gate", { delay: 35 });
  await expect(input).toHaveValue("Gachibowli main gate");
  await expect(docs.locator('[id$="playground-value"]')).toHaveValue(
    "Gachibowli main gate",
  );
  await expect(input).toHaveValue("Gachibowli main gate");
});

test("slider supports pointer and keyboard", async ({ page }) => {
  await page.goto(
    "/iframe.html?id=molecules-inputs-slider--playground&viewMode=story",
  );
  const slider = page.getByRole("slider", { name: "Detour distance" });
  await expect(slider).toHaveAttribute("aria-valuenow", "4");
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", "5");
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuenow", "10");
  const box = (await slider.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(20, box.y + box.height / 2, { steps: 12 });
  await page.mouse.up();
  await expect(slider).toHaveAttribute("aria-valuenow", "0");
});

test("icon gallery searches, filters and copies public code", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(
    "/iframe.html?id=atoms-reference-icons-iconcatalogue--playground&viewMode=story",
  );
  await page.getByRole("textbox", { name: "Search icons" }).fill("trash");
  await page.getByRole("button", { name: "Delete02", exact: true }).click();
  await page.getByRole("button", { name: "Copy" }).nth(1).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'import { Delete02Icon } from "@orrb/pulse-icons";',
  );
  await page.getByRole("textbox", { name: "Search icons" }).fill("");
  await page.getByRole("button", { name: "Finance", exact: true }).click();
  await expect(page.getByText("4 icons", { exact: true })).toBeVisible();
});

test("theme toolbar changes the component immediately", async ({ page }) => {
  const url = (mode: string) =>
    `/iframe.html?id=atoms-actions-button--playground&viewMode=story&globals=appearance:${mode}`;
  await page.goto(url("light"));
  const button = page.getByRole("button", { name: "Book Ride" });
  const light = await button.evaluate(
    (e) => getComputedStyle(e).backgroundColor,
  );
  await page.goto(url("dark"));
  await expect(button).not.toHaveCSS("background-color", light);
});
