import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Actions/Arrow",
  id: "organisms-reference-controls-arrow",
  component: getFixture("Arrow").component,
  args: {
    ...{
      direction: "right",
      variant: "medium",
      type: "straight",
      endPoints: "triangle",
      curved: false,
      height: 24,
    },
    ...getFixture("Arrow").props,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Visual or functional variant.",
      type: {
        name: "enum",
        value: ["small", "medium", "large"],
        required: false,
      },
      table: {
        type: { summary: '"small" | "medium" | "large" | undefined' },
        defaultValue: { summary: '"medium"' },
      },
    },
    direction: {
      control: "select",
      options: ["left", "right", "double"],
      description: "",
      type: {
        name: "enum",
        value: ["left", "right", "double"],
        required: false,
      },
      table: {
        type: { summary: '"left" | "right" | "double" | undefined' },
        defaultValue: { summary: '"right"' },
      },
    },
    type: {
      control: "select",
      options: ["straight", "dashed"],
      description: "",
      type: { name: "enum", value: ["straight", "dashed"], required: false },
      table: {
        type: { summary: '"straight" | "dashed" | undefined' },
        defaultValue: { summary: '"straight"' },
      },
    },
    endPoints: {
      control: "select",
      options: ["defaultLine", "triangle"],
      description: "",
      type: {
        name: "enum",
        value: ["defaultLine", "triangle"],
        required: false,
      },
      table: {
        type: { summary: '"defaultLine" | "triangle" | undefined' },
        defaultValue: { summary: '"triangle"' },
      },
    },
    curved: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    width: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    height: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "24" },
      },
    },
    color: {
      control: "color",
      description: "Explicit color; overrides the theme.",
      type: { name: "other", value: "string | undefined", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-arrow",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: [],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: "<Arrow />",
    },
  },
};
export const Example1: Story = {
  name: "Direction: Left",
  args: { direction: "left" },
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: ["direction"],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: '<Arrow direction="left" />',
    },
  },
};
export const Example2: Story = {
  name: "Direction: Right",
  args: { direction: "right" },
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: ["direction"],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: '<Arrow direction="right" />',
    },
  },
};
export const Example3: Story = {
  name: "Direction: Double",
  args: { direction: "double" },
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: ["direction"],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: '<Arrow direction="double" />',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Small",
  args: { variant: "small" },
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: ["variant"],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: '<Arrow variant="small" />',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Medium",
  args: { variant: "medium" },
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: ["variant"],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: '<Arrow variant="medium" />',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Large",
  args: { variant: "large" },
  render: (args) => <InteractiveExample name="Arrow" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Arrow",
      fields: [],
      explicit: ["variant"],
      defaults: {
        direction: '"right"',
        variant: '"medium"',
        type: '"straight"',
        endPoints: '"triangle"',
        curved: "false",
        height: "24",
      },
      imports: 'import { Arrow } from "@orrb/pulse";',
      setup: "",
      code: '<Arrow variant="large" />',
    },
  },
};
