import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/ScreenshotOptions",
  id: "organisms-capture-kit-screenshotoptions",
  component: getFixture("ScreenshotOptions").component,
  args: { ...{}, ...getFixture("ScreenshotOptions").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string) => void) | undefined" },
      },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Choice[] | undefined", required: false },
      table: {
        type: { summary: "Choice[] | undefined" },
        defaultValue: {
          summary:
            '[\n    { label: "Window", value: "window" },\n    { label: "Entire screen", value: "screen" },\n  ]',
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-capture-kit-screenshotoptions",
    docs: {
      description: {
        component:
          "Selects the screen capture area for a host-provided screenshot operation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ScreenshotOptions" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ScreenshotOptions",
      fields: [],
      explicit: [],
      defaults: {
        options:
          '[\n    { label: "Window", value: "window" },\n    { label: "Entire screen", value: "screen" },\n  ]',
      },
      imports: 'import { ScreenshotOptions } from "@orrb/pulse";',
      setup: "",
      code: "<ScreenshotOptions />",
    },
  },
};
