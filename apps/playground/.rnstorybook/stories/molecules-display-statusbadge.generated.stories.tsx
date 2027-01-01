import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Atoms/Identity & status/StatusBadge",
  id: "molecules-display-statusbadge",
  component: getFixture("StatusBadge").component,
  args: { ...{}, ...getFixture("StatusBadge").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible text.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    variant: {
      control: "select",
      options: ["dot", "standard", "stroke"],
      description: "Dot marker, solid fill, or tinted fill with a border.",
      type: {
        name: "enum",
        value: ["dot", "standard", "stroke"],
        required: false,
      },
      table: { type: { summary: '"dot" | "standard" | "stroke" | undefined' } },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large", "xsmall", "xlarge"],
      description: "Component size preset.",
      type: {
        name: "enum",
        value: ["small", "medium", "large", "xsmall", "xlarge"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"small" | "medium" | "large" | "xsmall" | "xlarge" | undefined',
        },
      },
    },
    tone: {
      control: "select",
      options: ["info", "neutral", "success", "warning", "error"],
      description: "Semantic colour role.",
      type: {
        name: "enum",
        value: ["info", "neutral", "success", "warning", "error"],
        required: false,
      },
      table: { type: { summary: "Tone | undefined" } },
    },
    color: {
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
      description: "Named color; tone is preferred for meaning.",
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
    customColor: {
      control: "text",
      description: "Six-digit hex color; overrides tone and color.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    max: {
      control: "number",
      description: "Largest number shown before a plus sign.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    dataTestId: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { disable: true, type: { summary: "string | undefined" } },
    },
    showZero: {
      control: "boolean",
      description: "Show the badge when the count is zero.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    invisible: {
      control: "boolean",
      description: "Hide the badge without unmounting its parent.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    status: {
      control: "select",
      options: ["success", "active", "pending", "failed", "inactive"],
      description: "",
      type: {
        name: "enum",
        value: ["success", "active", "pending", "failed", "inactive"],
        required: false,
      },
      table: {
        type: {
          summary:
            '"success" | "active" | "pending" | "failed" | "inactive" | undefined',
        },
      },
    },
    badgeContent: {
      control: false,
      description: "Number or custom content; takes precedence over label.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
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
    pulseDocId: "molecules-display-statusbadge",
    docs: {
      description: {
        component: "Communicates a semantic status using a short label.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" />',
    },
  },
};
export const Example1: Story = {
  name: "Tone: Info",
  args: { tone: "info" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" tone="info" />',
    },
  },
};
export const Example2: Story = {
  name: "Tone: Neutral",
  args: { tone: "neutral" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" tone="neutral" />',
    },
  },
};
export const Example3: Story = {
  name: "Tone: Success",
  args: { tone: "success" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" tone="success" />',
    },
  },
};
export const Example4: Story = {
  name: "Tone: Warning",
  args: { tone: "warning" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" tone="warning" />',
    },
  },
};
export const Example5: Story = {
  name: "Tone: Error",
  args: { tone: "error" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["tone"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" tone="error" />',
    },
  },
};
export const Example6: Story = {
  name: "Variant: Dot",
  args: { variant: "dot" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" variant="dot" />',
    },
  },
};
export const Example7: Story = {
  name: "Variant: Standard",
  args: { variant: "standard" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" variant="standard" />',
    },
  },
};
export const Example8: Story = {
  name: "Variant: Stroke",
  args: { variant: "stroke" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["variant"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" variant="stroke" />',
    },
  },
};
export const Example9: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" size="small" />',
    },
  },
};
export const Example10: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" size="medium" />',
    },
  },
};
export const Example11: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" size="large" />',
    },
  },
};
export const Example12: Story = {
  name: "Size: Xsmall",
  args: { size: "xsmall" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" size="xsmall" />',
    },
  },
};
export const Example13: Story = {
  name: "Size: Xlarge",
  args: { size: "xlarge" },
  render: (args) => <InteractiveExample name="StatusBadge" args={args} />,
  parameters: {
    pulseUsage: {
      name: "StatusBadge",
      fields: [
        { name: "label", expression: '"Confirmed"' },
        { name: "status", expression: '"active"' },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { StatusBadge } from "@orrb/pulse";',
      setup: "",
      code: '<StatusBadge label="Confirmed" status="active" size="xlarge" />',
    },
  },
};
