import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/PageNotFound",
  id: "organisms-reference-patterns-pagenotfound",
  component: getFixture("PageNotFound").component,
  args: { ...{}, ...getFixture("PageNotFound").props },
  argTypes: {
    onBack: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-pagenotfound",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PageNotFound" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PageNotFound",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { PageNotFound } from "@orrb/pulse";',
      setup: "",
      code: "<PageNotFound />",
    },
  },
};
