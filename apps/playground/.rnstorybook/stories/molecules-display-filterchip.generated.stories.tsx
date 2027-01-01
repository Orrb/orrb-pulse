import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";
const meta = {
  title: "Atoms/Identity & status/FilterChip",
  id: "molecules-display-filterchip",
  component: getFixture("FilterChip").component,
  args: { ...{ selected: false }, ...getFixture("FilterChip").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    size: {
      control: "select",
      options: ["small", "medium"],
      description: "Small is 36 points tall and keeps a 48-point touch area.",
      type: { name: "enum", value: ["small", "medium"], required: false },
      table: { type: { summary: '"small" | "medium" | undefined' } },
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
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    icon: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Leading icon; inherits the chip's text color.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    onPress: {
      control: false,
      description: "Omit for a static, non-interactive chip.",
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
    onRemove: {
      control: false,
      description: "Adds a remove action inside the chip.",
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
    onToggle: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((selected: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((selected: boolean) => void) | undefined" },
      },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<ViewStyle>" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-filterchip",
    docs: {
      description: {
        component: "Selectable filter label for refining visible data.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FilterChip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FilterChip",
      fields: [
        { name: "label", expression: '"Verified drivers"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: [],
      defaults: { selected: "false" },
      imports: 'import { FilterChip } from "@orrb/pulse";',
      setup: "",
      code: '<FilterChip label="Verified drivers" onPress={() => undefined} selected />',
    },
  },
};
export const Example1: Story = {
  name: "Selected on",
  args: { selected: true },
  render: (args) => <InteractiveExample name="FilterChip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FilterChip",
      fields: [
        { name: "label", expression: '"Verified drivers"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["selected"],
      defaults: { selected: "false" },
      imports: 'import { FilterChip } from "@orrb/pulse";',
      setup: "",
      code: '<FilterChip label="Verified drivers" onPress={() => undefined} selected />',
    },
  },
};
export const Example2: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="FilterChip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FilterChip",
      fields: [
        { name: "label", expression: '"Verified drivers"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: { selected: "false" },
      imports: 'import { FilterChip } from "@orrb/pulse";',
      setup: "",
      code: '<FilterChip label="Verified drivers" onPress={() => undefined} selected size="small" />',
    },
  },
};
export const Example3: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="FilterChip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FilterChip",
      fields: [
        { name: "label", expression: '"Verified drivers"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["size"],
      defaults: { selected: "false" },
      imports: 'import { FilterChip } from "@orrb/pulse";',
      setup: "",
      code: '<FilterChip label="Verified drivers" onPress={() => undefined} selected size="medium" />',
    },
  },
};
export const Example4: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="FilterChip" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FilterChip",
      fields: [
        { name: "label", expression: '"Verified drivers"' },
        { name: "onPress", expression: "()=>undefined" },
        { name: "selected", expression: "true" },
      ],
      explicit: ["disabled"],
      defaults: { selected: "false" },
      imports: 'import { FilterChip } from "@orrb/pulse";',
      setup: "",
      code: '<FilterChip label="Verified drivers" onPress={() => undefined} selected disabled />',
    },
  },
};
