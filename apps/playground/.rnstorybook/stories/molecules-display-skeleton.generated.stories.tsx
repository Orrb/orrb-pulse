import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Feedback/Skeleton",
  id: "molecules-display-skeleton",
  component: getFixture("Skeleton").component,
  args: {
    ...{ height: 18, loading: true, radius: 8, reserveSpace: false },
    ...getFixture("Skeleton").props,
  },
  argTypes: {
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    height: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "18" },
      },
    },
    radius: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "8" },
      },
    },
    reserveSpace: {
      control: "boolean",
      description:
        "Retain the layout space after loading completes when no children are supplied.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    width: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "number | `${number}%` | undefined",
        required: false,
      },
      table: {
        type: { summary: "number | `${number}%` | undefined" },
        defaultValue: { summary: '"100%"' },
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-skeleton",
    docs: {
      description: {
        component:
          "Reserved placeholder and reduced-motion-aware content handoff without continuous shimmer.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Skeleton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Skeleton",
      fields: [
        { name: "height", expression: "72" },
        { name: "loading", expression: "true" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: {
        height: "18",
        width: '"100%"',
        loading: "true",
        radius: "8",
        reserveSpace: "false",
      },
      imports:
        'import { Skeleton } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Skeleton height={72}><Text>Your morning commute</Text></Skeleton>",
    },
  },
};
export const Example1: Story = {
  name: "Loading off",
  args: { loading: false },
  render: (args) => <InteractiveExample name="Skeleton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Skeleton",
      fields: [
        { name: "height", expression: "72" },
        { name: "loading", expression: "true" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["loading"],
      defaults: {
        height: "18",
        width: '"100%"',
        loading: "true",
        radius: "8",
        reserveSpace: "false",
      },
      imports:
        'import { Skeleton } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Skeleton height={72} loading={false}><Text>Your morning commute</Text></Skeleton>",
    },
  },
};
export const Example2: Story = {
  name: "Rounded placeholder",
  args: { radius: 24, height: 72 },
  render: (args) => <InteractiveExample name="Skeleton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Skeleton",
      fields: [
        { name: "height", expression: "72" },
        { name: "loading", expression: "true" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["radius", "height"],
      defaults: {
        height: "18",
        width: '"100%"',
        loading: "true",
        radius: "8",
        reserveSpace: "false",
      },
      imports:
        'import { Skeleton } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<Skeleton height={72} radius={24}><Text>Your morning commute</Text></Skeleton>",
    },
  },
};
export const Example3: Story = {
  name: "Compact width",
  args: { width: "65%", height: 24 },
  render: (args) => <InteractiveExample name="Skeleton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Skeleton",
      fields: [
        { name: "height", expression: "72" },
        { name: "loading", expression: "true" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["width", "height"],
      defaults: {
        height: "18",
        width: '"100%"',
        loading: "true",
        radius: "8",
        reserveSpace: "false",
      },
      imports:
        'import { Skeleton } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Skeleton height={24} width="65%"><Text>Your morning commute</Text></Skeleton>',
    },
  },
};
export const Example4: Story = {
  name: "Accessible loading",
  args: { accessibilityLabel: "Loading ride information" },
  render: (args) => <InteractiveExample name="Skeleton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Skeleton",
      fields: [
        { name: "height", expression: "72" },
        { name: "loading", expression: "true" },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: ["accessibilityLabel"],
      defaults: {
        height: "18",
        width: '"100%"',
        loading: "true",
        radius: "8",
        reserveSpace: "false",
      },
      imports:
        'import { Skeleton } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Skeleton\n  height={72}\n  accessibilityLabel="Loading ride information"\n>\n  <Text>Your morning commute</Text>\n</Skeleton>',
    },
  },
};
