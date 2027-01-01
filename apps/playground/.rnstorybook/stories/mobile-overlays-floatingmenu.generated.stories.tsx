import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/FloatingMenu",
  id: "mobile-overlays-floatingmenu",
  component: getFixture("FloatingMenu").component,
  args: {
    ...{
      defaultOpen: false,
      disabled: false,
      closeOnSelect: true,
      maxMenuHeight: 320,
    },
    ...getFixture("FloatingMenu").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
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
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    defaultOpen: {
      control: "boolean",
      description: "Initial expanded or open state.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    actions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "({ label: string; onPress: () => void; destructive?: boolean; disabled?: boolean; } & { id?: string; icon?: React.ReactNode; })[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "({ label: string; onPress: () => void; destructive?: boolean; disabled?: boolean; } & { id?: string; icon?: React.ReactNode; })[]",
        },
      },
    },
    closeOnSelect: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    maxMenuHeight: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "320" },
      },
    },
    onOpenChange: {
      control: false,
      description: "",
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
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-floatingmenu",
    docs: {
      description: {
        component:
          "Compatibility name for ContextMenu. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FloatingMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FloatingMenu",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "actions",
          expression: '[{"label":"Book ride","onPress":() => undefined}]',
        },
        { name: "open", expression: "false" },
      ],
      explicit: [],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { FloatingMenu } from "@orrb/pulse";',
      setup: "",
      code: '<FloatingMenu\n  label="Book ride"\n  actions={[{"label":"Book ride","onPress":() => undefined}]}\n  open={false}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="FloatingMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FloatingMenu",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "actions",
          expression: '[{"label":"Book ride","onPress":() => undefined}]',
        },
        { name: "open", expression: "false" },
      ],
      explicit: ["open"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { FloatingMenu } from "@orrb/pulse";',
      setup: "",
      code: '<FloatingMenu\n  label="Book ride"\n  actions={[{"label":"Book ride","onPress":() => undefined}]}\n  open\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => <InteractiveExample name="FloatingMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FloatingMenu",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "actions",
          expression: '[{"label":"Book ride","onPress":() => undefined}]',
        },
        { name: "open", expression: "false" },
      ],
      explicit: ["defaultOpen"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { FloatingMenu } from "@orrb/pulse";',
      setup: "",
      code: '<FloatingMenu\n  label="Book ride"\n  actions={[{"label":"Book ride","onPress":() => undefined}]}\n  open={false}\n  defaultOpen\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="FloatingMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FloatingMenu",
      fields: [
        { name: "label", expression: '"Book ride"' },
        {
          name: "actions",
          expression: '[{"label":"Book ride","onPress":() => undefined}]',
        },
        { name: "open", expression: "false" },
      ],
      explicit: ["disabled"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { FloatingMenu } from "@orrb/pulse";',
      setup: "",
      code: '<FloatingMenu\n  label="Book ride"\n  actions={[{"label":"Book ride","onPress":() => undefined}]}\n  open={false}\n  disabled\n/>',
    },
  },
};
