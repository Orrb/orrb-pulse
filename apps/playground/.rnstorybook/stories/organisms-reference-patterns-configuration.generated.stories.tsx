import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/Configuration",
  id: "organisms-reference-patterns-configuration",
  component: getFixture("Configuration").component,
  args: { ...{ title: "Preferences" }, ...getFixture("Configuration").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Preferences"' },
      },
    },
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ id: string; label: string; description?: string; enabled: boolean; disabled?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; label: string; description?: string; enabled: boolean; disabled?: boolean; }[]",
        },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(id: string, enabled: boolean) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(id: string, enabled: boolean) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-configuration",
    docs: {
      description: {
        component: "Configuration using the supplied title, items.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Configuration" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Configuration",
      fields: [
        { name: "title", expression: '"Ride preferences"' },
        {
          name: "items",
          expression:
            '[{id:"notify",label:"Trip reminders",enabled:true},{id:"location",label:"Share location",enabled:false}]',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { title: '"Preferences"' },
      imports: 'import { Configuration } from "@orrb/pulse";',
      setup: "",
      code: '<Configuration\n  title="Ride preferences"\n  items={[{id:"notify",label:"Trip reminders",enabled:true},{id:"location",label:"Share location",enabled:false}]}\n  onChange={() => undefined}\n/>',
    },
  },
};
