import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/ActionSheet",
  id: "mobile-overlays-actionsheet",
  component: getFixture("ActionSheet").component,
  args: { ...{}, ...getFixture("ActionSheet").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    actions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ label: string; onPress: () => void; destructive?: boolean; disabled?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ label: string; onPress: () => void; destructive?: boolean; disabled?: boolean; }[]",
        },
      },
    },
    dismissible: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    fullScreen: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-actionsheet",
    docs: {
      description: { component: "Action Sheet using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ActionSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActionSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        {
          name: "actions",
          expression: '[{label:"Continue",onPress:()=>undefined}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ActionSheet } from "@orrb/pulse";',
      setup: "",
      code: '<ActionSheet\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  actions={[{label:"Continue",onPress:()=>undefined}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="ActionSheet" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ActionSheet",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        {
          name: "actions",
          expression: '[{label:"Continue",onPress:()=>undefined}]',
        },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { ActionSheet } from "@orrb/pulse";',
      setup: "",
      code: '<ActionSheet\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  actions={[{label:"Continue",onPress:()=>undefined}]}\n/>',
    },
  },
};
