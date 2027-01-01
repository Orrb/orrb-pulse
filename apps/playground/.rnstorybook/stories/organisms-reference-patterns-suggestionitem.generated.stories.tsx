import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/SuggestionItem",
  id: "organisms-reference-patterns-suggestionitem",
  component: getFixture("SuggestionItem").component,
  args: { ...{}, ...getFixture("SuggestionItem").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: {
        name: "other",
        value: "MenuOption[] | undefined",
        required: false,
      },
      table: { type: { summary: "MenuOption[] | undefined" } },
    },
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    selected: {
      control: "boolean",
      description: "Shows the selected state.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    chipLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    avatarUrl: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    chipColor: {
      control: "select",
      options: [
        "complementary",
        "green",
        "yellow",
        "red",
        "blue",
        "gray",
        "lightGray",
        "orange",
        "brand",
        "purple",
        "black",
      ],
      description: "",
      type: {
        name: "enum",
        value: [
          "complementary",
          "green",
          "yellow",
          "red",
          "blue",
          "gray",
          "lightGray",
          "orange",
          "brand",
          "purple",
          "black",
        ],
        required: false,
      },
      table: { type: { summary: "BadgeColor | undefined" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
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
    pulseDocId: "organisms-reference-patterns-suggestionitem",
    docs: {
      description: {
        component:
          "Suggestion Item using the supplied label, value, description, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SuggestionItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SuggestionItem",
      fields: [
        { name: "label", expression: '"Cyber Towers"' },
        { name: "value", expression: '"cyber"' },
        { name: "description", expression: '"Gate 2"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SuggestionItem } from "@orrb/pulse";',
      setup: "",
      code: '<SuggestionItem label="Cyber Towers" value="cyber" description="Gate 2" />',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SuggestionItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SuggestionItem",
      fields: [
        { name: "label", expression: '"Cyber Towers"' },
        { name: "value", expression: '"cyber"' },
        { name: "description", expression: '"Gate 2"' },
      ],
      explicit: ["disabled"],
      defaults: {},
      imports: 'import { SuggestionItem } from "@orrb/pulse";',
      setup: "",
      code: '<SuggestionItem label="Cyber Towers" value="cyber" description="Gate 2" disabled />',
    },
  },
};
export const Example2: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="SuggestionItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SuggestionItem",
      fields: [
        { name: "label", expression: '"Cyber Towers"' },
        { name: "value", expression: '"cyber"' },
        { name: "description", expression: '"Gate 2"' },
      ],
      explicit: ["selected"],
      defaults: {},
      imports: 'import { SuggestionItem } from "@orrb/pulse";',
      setup: "",
      code: '<SuggestionItem label="Cyber Towers" value="cyber" description="Gate 2" selected />',
    },
  },
};
