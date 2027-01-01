import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/DeviceSettingsMenu",
  id: "organisms-capture-kit-devicesettingsmenu",
  component: getFixture("DeviceSettingsMenu").component,
  args: { ...{}, ...getFixture("DeviceSettingsMenu").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    devices: {
      control: false,
      description: "",
      type: { name: "other", value: "Choice[]", required: true },
      table: { type: { summary: "Choice[]" } },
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
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-capture-kit-devicesettingsmenu",
    docs: {
      description: {
        component: "Selects from the devices provided by the host application.",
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
    <InteractiveExample name="DeviceSettingsMenu" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "DeviceSettingsMenu",
      fields: [
        {
          name: "devices",
          expression:
            '[{value:"built-in",label:"Built-in microphone"},{value:"headset",label:"Headset"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DeviceSettingsMenu } from "@orrb/pulse";',
      setup: "",
      code: '<DeviceSettingsMenu\n  devices={[{value:"built-in",label:"Built-in microphone"},{value:"headset",label:"Headset"}]}\n/>',
    },
  },
};
