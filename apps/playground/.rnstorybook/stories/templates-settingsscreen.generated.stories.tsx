import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/SettingsScreen",
  id: "templates-settingsscreen",
  component: getFixture("SettingsScreen").component,
  args: { ...{}, ...getFixture("SettingsScreen").props },
  argTypes: {
    settings: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; label: string; value: boolean; }[]",
        required: true,
      },
      table: {
        type: { summary: "{ id: string; label: string; value: boolean; }[]" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(id: string, v: boolean) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(id: string, v: boolean) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-settingsscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SettingsScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SettingsScreen",
      fields: [
        {
          name: "settings",
          expression: '[{"id":"example-1","label":"Book ride","value":false}]',
        },
        { name: "onChange", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SettingsScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<SettingsScreen\n  settings={[{"id":"example-1","label":"Book ride","value":false}]}\n  onChange={() => undefined}\n/>',
    },
  },
};
