import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Disclosure/Accordion",
  id: "molecules-display-accordion",
  component: getFixture("Accordion").component,
  args: {
    ...{ defaultOpen: false, disabled: false, size: "medium" },
    ...getFixture("Accordion").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Visible heading of the disclosure.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Header and content density.",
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
      description: "Prevents opening or closing the section.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    open: {
      control: "boolean",
      description: "Current expansion when controlled.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    defaultOpen: {
      control: "boolean",
      description: "Initial expansion when uncontrolled.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    description: {
      control: "text",
      description: "Optional supporting information below the heading.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onOpenChange: {
      control: false,
      description:
        "Called with the next expanded state when the header is activated.",
      type: {
        name: "other",
        value: "((open: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((open: boolean) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-accordion",
    docs: {
      description: {
        component:
          "Expandable section for optional details, grouped settings or supporting information.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
export const Example1: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["defaultOpen"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n  defaultOpen\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
export const Example2: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n  open\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n  disabled\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
export const Example4: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n  size="small"\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
export const Example5: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n  size="medium"\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
export const Example6: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="Accordion" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Accordion",
      fields: [
        { name: "title", expression: '"Ride details"' },
        {
          name: "description",
          expression: '"Pickup and departure information"',
        },
        { name: "children", expression: "exampleNode" },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: { defaultOpen: "false", disabled: "false", size: '"medium"' },
      imports:
        'import { Accordion } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<Accordion\n  title="Ride details"\n  description="Pickup and departure information"\n  onOpenChange={() => undefined}\n  size="large"\n>\n  <Text>Your morning commute</Text>\n</Accordion>',
    },
  },
};
