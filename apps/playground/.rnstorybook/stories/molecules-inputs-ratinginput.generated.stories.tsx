import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Form controls/RatingInput",
  id: "molecules-inputs-ratinginput",
  component: getFixture("RatingInput").component,
  args: {
    ...{
      defaultValue: 0,
      max: 5,
      disabled: false,
      size: "medium",
      allowClear: false,
      haptic: false,
    },
    ...getFixture("RatingInput").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Component size preset.",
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
      control: "number",
      description: "Initial value for uncontrolled use.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "5" },
      },
    },
    allowClear: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    haptic: {
      control: "boolean",
      description: "Plays a light haptic on activation (native only).",
      type: { name: "boolean", required: false },
      table: {
        category: "Advanced",
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((v: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((v: number) => void) | undefined" },
      },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-ratinginput",
    docs: {
      description: {
        component:
          "Accessible star rating with vector liquid fill and restrained settle.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: "<RatingInput value={3} onChange={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: "<RatingInput value={3} onChange={() => undefined} disabled />",
    },
  },
};
export const Example2: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: '<RatingInput value={3} onChange={() => undefined} size="small" />',
    },
  },
};
export const Example3: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: '<RatingInput value={3} onChange={() => undefined} size="medium" />',
    },
  },
};
export const Example4: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: '<RatingInput value={3} onChange={() => undefined} size="large" />',
    },
  },
};
export const Example5: Story = {
  name: "Unrated",
  args: { value: 0 },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: "<RatingInput value={0} onChange={() => undefined} />",
    },
  },
};
export const Example6: Story = {
  name: "Full rating",
  args: { value: 5 },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: "<RatingInput value={5} onChange={() => undefined} />",
    },
  },
};
export const Example7: Story = {
  name: "Clearable",
  args: { allowClear: true },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["allowClear"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: "<RatingInput value={3} onChange={() => undefined} allowClear />",
    },
  },
};
export const Example8: Story = {
  name: "Ten stars",
  args: { max: 10, value: 6 },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["max", "value"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: "<RatingInput value={6} onChange={() => undefined} max={10} />",
    },
  },
};
export const Example9: Story = {
  name: "Large star",
  args: { size: "large", value: 4 },
  render: (args) => <InteractiveExample name="RatingInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingInput",
      fields: [
        { name: "value", expression: "3" },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["size", "value"],
      defaults: {
        defaultValue: "0",
        max: "5",
        disabled: "false",
        size: '"medium"',
        allowClear: "false",
        haptic: "false",
      },
      imports: 'import { RatingInput } from "@orrb/pulse";',
      setup: "",
      code: '<RatingInput value={4} onChange={() => undefined} size="large" />',
    },
  },
};
