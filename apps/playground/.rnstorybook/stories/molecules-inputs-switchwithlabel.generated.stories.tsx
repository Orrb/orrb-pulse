import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/SwitchWithLabel",
  id: "molecules-inputs-switchwithlabel",
  component: getFixture("SwitchWithLabel").component,
  args: {
    ...{
      defaultChecked: false,
      size: "medium",
      labelPlacement: "start",
      haptic: false,
    },
    ...getFixture("SwitchWithLabel").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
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
      table: { type: { summary: "boolean | undefined" } },
    },
    checked: {
      control: "boolean",
      description: "Selected state for controlled use.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    defaultChecked: {
      control: "boolean",
      description: "Initial selected state for uncontrolled use.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    labelPlacement: {
      control: "select",
      options: ["start", "end"],
      description: "Side of the control the label sits on.",
      type: { name: "enum", value: ["start", "end"], required: false },
      table: {
        type: { summary: '"start" | "end" | undefined' },
        defaultValue: { summary: '"start"' },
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
        value: "((v: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((v: boolean) => void) | undefined" },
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
    pulseDocId: "molecules-inputs-switchwithlabel",
    docs: {
      description: {
        component:
          "Compatibility name for Switch. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: [],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Checked on",
  args: { checked: true },
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["checked"],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Default checked on",
  args: { defaultChecked: true },
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["defaultChecked"],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  defaultChecked\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["disabled"],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  disabled\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["size"],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  size="small"\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["size"],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  size="medium"\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="SwitchWithLabel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SwitchWithLabel",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "checked", expression: "false" },
        { name: "onChange", expression: "() => undefined" },
        { name: "description", expression: '"Pickup near the main entrance"' },
      ],
      explicit: ["size"],
      defaults: {
        defaultChecked: "false",
        size: '"medium"',
        labelPlacement: '"start"',
        haptic: "false",
      },
      imports: 'import { SwitchWithLabel } from "@orrb/pulse";',
      setup: "",
      code: '<SwitchWithLabel\n  label="Book ride"\n  checked={false}\n  onChange={() => undefined}\n  description="Pickup near the main entrance"\n  size="large"\n/>',
    },
  },
};
