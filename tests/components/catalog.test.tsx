import React from "react";
import { render, cleanup } from "@testing-library/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PulseThemeProvider } from "@orrb/pulse";
import { fixtures } from "../../apps/playground/story-fixtures/catalog";
const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};
afterEach(cleanup);
describe("public component render catalogue", () => {
  test.each(
    fixtures.flatMap((f) =>
      (
        [
          ["light", "standard"],
          ["light", "glass"],
          ["dark", "standard"],
          ["dark", "glass"],
        ] as const
      ).map(([mode, style]) => [f.name, mode, style, f] as const),
    ),
  )("%s mounts in %s %s", (_name, mode, style, f) => {
    const C = f.component;
    const tree = render(
      <SafeAreaProvider initialMetrics={metrics}>
        <PulseThemeProvider colorMode={mode} visualStyle={style}>
          <C {...f.props} />
        </PulseThemeProvider>
      </SafeAreaProvider>,
    );
    expect(tree.toJSON()).toBeDefined();
    tree.unmount();
  });
});
