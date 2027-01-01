import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/FavoriteButton",
  id: "organisms-favoritebutton-favoritebutton",
  component: getFixture("FavoriteButton").component,
  args: { ...{ disabled: false }, ...getFixture("FavoriteButton").props },
  argTypes: {
    label: {
      control: "text",
      description: "Required because the control is icon-only.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onSelectedChange: {
      control: false,
      description:
        "Omit for read-only display; the parent owns the saved state and any rollback.",
      type: {
        name: "other",
        value: "((next: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((next: boolean) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-favoritebutton-favoritebutton",
    docs: {
      description: { component: "Favorite Button using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FavoriteButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FavoriteButton",
      fields: [
        { name: "label", expression: '"Save ride"' },
        { name: "selected", expression: "false" },
        { name: "onSelectedChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { disabled: "false" },
      imports: 'import { FavoriteButton } from "@orrb/pulse";',
      setup: "",
      code: '<FavoriteButton label="Save ride" selected={false} onSelectedChange={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="FavoriteButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FavoriteButton",
      fields: [
        { name: "label", expression: '"Save ride"' },
        { name: "selected", expression: "false" },
        { name: "onSelectedChange", expression: "()=>undefined" },
      ],
      explicit: ["selected"],
      defaults: { disabled: "false" },
      imports: 'import { FavoriteButton } from "@orrb/pulse";',
      setup: "",
      code: '<FavoriteButton label="Save ride" selected onSelectedChange={() => undefined} />',
    },
  },
};
export const Example2: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="FavoriteButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FavoriteButton",
      fields: [
        { name: "label", expression: '"Save ride"' },
        { name: "selected", expression: "false" },
        { name: "onSelectedChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { disabled: "false" },
      imports: 'import { FavoriteButton } from "@orrb/pulse";',
      setup: "",
      code: '<FavoriteButton\n  label="Save ride"\n  selected={false}\n  onSelectedChange={() => undefined}\n  disabled\n/>',
    },
  },
};
