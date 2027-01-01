import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/NavigationDrawer",
  id: "atoms-interactions-navigationdrawer",
  component: getFixture("NavigationDrawer").component,
  args: { ...{}, ...getFixture("NavigationDrawer").props },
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
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; label: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ id: string; label: string; }[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: { name: "other", value: "(id: string) => void", required: true },
      table: { category: "Events", type: { summary: "(id: string) => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-interactions-navigationdrawer",
    docs: {
      description: {
        component: "Navigation Drawer using the supplied title, items.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="NavigationDrawer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NavigationDrawer",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        {
          name: "items",
          expression: '[{"id":"example-1","label":"Book ride"}]',
        },
        { name: "onSelect", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { NavigationDrawer } from "@orrb/pulse";',
      setup: "",
      code: '<NavigationDrawer\n  open={false}\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  items={[{"id":"example-1","label":"Book ride"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="NavigationDrawer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "NavigationDrawer",
      fields: [
        { name: "open", expression: "false" },
        { name: "onClose", expression: "() => undefined" },
        { name: "title", expression: '"Your upcoming commute"' },
        {
          name: "items",
          expression: '[{"id":"example-1","label":"Book ride"}]',
        },
        { name: "onSelect", expression: "() => undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { NavigationDrawer } from "@orrb/pulse";',
      setup: "",
      code: '<NavigationDrawer\n  open\n  onClose={() => undefined}\n  title="Your upcoming commute"\n  items={[{"id":"example-1","label":"Book ride"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
