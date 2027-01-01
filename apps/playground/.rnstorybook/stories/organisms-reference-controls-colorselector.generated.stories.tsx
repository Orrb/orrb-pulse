import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Form controls/ColorSelector",
  id: "organisms-reference-controls-colorselector",
  component: getFixture("ColorSelector").component,
  args: {
    ...{
      defaultValue: "#167A70",
      disabled: false,
      allowAlpha: false,
      defaultFormat: "hex",
    },
    ...getFixture("ColorSelector").props,
  },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"#167A70"' },
      },
    },
    allowAlpha: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    format: {
      control: "select",
      options: ["hex", "rgb", "hsb"],
      description: "",
      type: { name: "enum", value: ["hex", "rgb", "hsb"], required: false },
      table: { type: { summary: "ColorFormat | undefined" } },
    },
    defaultFormat: {
      control: "select",
      options: ["hex", "rgb", "hsb"],
      description: "",
      type: { name: "enum", value: ["hex", "rgb", "hsb"], required: false },
      table: {
        type: { summary: "ColorFormat | undefined" },
        defaultValue: { summary: '"hex"' },
      },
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
    swatches: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: {
        type: { summary: "string[] | undefined" },
        defaultValue: {
          summary:
            '["#167A70", "#194E8A", "#C77822", "#B5253D", "#111827", "#FFFFFF"]',
        },
      },
    },
    onFormatChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((format: ColorFormat) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((format: ColorFormat) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-colorselector",
    docs: {
      description: { component: "Color Selector using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ColorSelector" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ColorSelector",
      fields: [{ name: "defaultValue", expression: '"#167A70"' }],
      explicit: [],
      defaults: {
        defaultValue: '"#167A70"',
        swatches:
          '["#167A70", "#194E8A", "#C77822", "#B5253D", "#111827", "#FFFFFF"]',
        disabled: "false",
        allowAlpha: "false",
        defaultFormat: '"hex"',
      },
      imports: 'import { ColorSelector } from "@orrb/pulse";',
      setup: "",
      code: "<ColorSelector />",
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="ColorSelector" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ColorSelector",
      fields: [{ name: "defaultValue", expression: '"#167A70"' }],
      explicit: ["disabled"],
      defaults: {
        defaultValue: '"#167A70"',
        swatches:
          '["#167A70", "#194E8A", "#C77822", "#B5253D", "#111827", "#FFFFFF"]',
        disabled: "false",
        allowAlpha: "false",
        defaultFormat: '"hex"',
      },
      imports: 'import { ColorSelector } from "@orrb/pulse";',
      setup: "",
      code: "<ColorSelector disabled />",
    },
  },
};
export const Example2: Story = {
  name: "Allow alpha on",
  args: { allowAlpha: true },
  render: (args) => <InteractiveExample name="ColorSelector" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ColorSelector",
      fields: [{ name: "defaultValue", expression: '"#167A70"' }],
      explicit: ["allowAlpha"],
      defaults: {
        defaultValue: '"#167A70"',
        swatches:
          '["#167A70", "#194E8A", "#C77822", "#B5253D", "#111827", "#FFFFFF"]',
        disabled: "false",
        allowAlpha: "false",
        defaultFormat: '"hex"',
      },
      imports: 'import { ColorSelector } from "@orrb/pulse";',
      setup: "",
      code: "<ColorSelector allowAlpha />",
    },
  },
};
