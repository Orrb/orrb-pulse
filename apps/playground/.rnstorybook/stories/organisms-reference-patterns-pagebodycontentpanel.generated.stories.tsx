import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Layouts/Structure/PageBodyContentPanel",
  id: "organisms-reference-patterns-pagebodycontentpanel",
  component: getFixture("PageBodyContentPanel").component,
  args: {
    ...{ scrollable: true },
    ...getFixture("PageBodyContentPanel").props,
  },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    scrollable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-pagebodycontentpanel",
    docs: {
      description: {
        component: "Page Body Content Panel using the supplied children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PageBodyContentPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PageBodyContentPanel",
      fields: [{ name: "children", expression: "exampleNode" }],
      explicit: [],
      defaults: { scrollable: "true" },
      imports:
        'import { PageBodyContentPanel } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<PageBodyContentPanel><Text>Your morning commute</Text></PageBodyContentPanel>",
    },
  },
};
