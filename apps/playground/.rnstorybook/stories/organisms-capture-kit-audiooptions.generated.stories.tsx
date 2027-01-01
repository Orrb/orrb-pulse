import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/AudioOptions",
  id: "organisms-capture-kit-audiooptions",
  component: getFixture("AudioOptions").component,
  args: { ...{}, ...getFixture("AudioOptions").props },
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
            '[\n    { label: "Microphone", value: "microphone" },\n    { label: "System audio", value: "system" },\n  ]',
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-capture-kit-audiooptions",
    docs: {
      description: {
        component:
          "Selects an audio capture source; the capture adapter owns recording and permissions.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AudioOptions" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioOptions",
      fields: [],
      explicit: [],
      defaults: {
        options:
          '[\n    { label: "Microphone", value: "microphone" },\n    { label: "System audio", value: "system" },\n  ]',
      },
      imports: 'import { AudioOptions } from "@orrb/pulse";',
      setup: "",
      code: "<AudioOptions />",
    },
  },
};
