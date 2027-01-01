import React from "react";
import fs from "node:fs";
import path from "node:path";
import { render } from "@testing-library/react-native";
import { PulseThemeProvider } from "@orrb/pulse";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { getFixture } from "../../apps/playground/story-fixtures/catalog";
const folder = path.resolve(
  __dirname,
  "../../apps/playground/storybook-public/components",
);
const examples = fs.readdirSync(folder).flatMap((file) => {
  const doc = JSON.parse(fs.readFileSync(path.join(folder, file), "utf8")) as {
    name: string;
    examples: { name: string; args: Record<string, unknown> }[];
  };
  return doc.examples.slice(1).map((e) => ({ component: doc.name, ...e }));
});
const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
};
test.each(examples)("$component — $name renders", ({ component, args }) => {
  const f = getFixture(component);
  const C = f.component;
  const tree = render(
    <SafeAreaProvider initialMetrics={metrics}>
      <PulseThemeProvider reducedMotion colorMode="light">
        <C {...f.props} {...args} />
      </PulseThemeProvider>
    </SafeAreaProvider>,
  );
  expect(tree.toJSON()).toBeDefined();
  tree.unmount();
});
