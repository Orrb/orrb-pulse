import { describe, it, expect } from "vitest";
import { formatUsage } from "../apps/playground/story-fixtures/usage-format.mjs";
describe("variant-specific source", () => {
  const fields = [
    { name: "children", expression: '"Book Ride"' },
    { name: "variant", expression: '"primary"' },
  ];
  it("renders direct JSX instead of provider boilerplate", () =>
    expect(
      formatUsage("Button", fields, { size: "medium" }, {}, ["variant"]),
    ).toBe('<Button variant="primary" size="medium">Book Ride</Button>'));
  it("includes loading without redundant props", () =>
    expect(
      formatUsage(
        "Button",
        fields,
        { loading: true, fullWidth: false },
        { fullWidth: "false" },
        ["variant", "loading"],
      ),
    ).toBe('<Button variant="primary" loading>Book Ride</Button>'));
  it("tracks edited props", () =>
    expect(
      formatUsage(
        "Button",
        fields,
        { variant: "secondary", children: "Find Ride" },
        {},
        ["variant"],
      ),
    ).toBe('<Button variant="secondary">Find Ride</Button>'));
  it("preserves callbacks without executing them", () =>
    expect(
      formatUsage(
        "Button",
        [...fields, { name: "onPress", expression: "()=>undefined" }],
        {
          onPress: () => {
            throw Error("should not run");
          },
        },
        {},
        ["variant"],
      ),
    ).toContain("onPress={() => undefined}"));
});
