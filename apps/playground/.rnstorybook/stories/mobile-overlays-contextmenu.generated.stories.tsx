import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Overlays/ContextMenu",
  id: "mobile-overlays-contextmenu",
  component: getFixture("ContextMenu").component,
  args: {
    ...{
      defaultOpen: false,
      disabled: false,
      closeOnSelect: true,
      maxMenuHeight: 320,
    },
    ...getFixture("ContextMenu").props,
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
    pulseDocId: "mobile-overlays-contextmenu",
    docs: {
      description: {
        component:
          "Anchored disclosure menu with shared measured height animation and optional controlled open state.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu\n  label="Ride actions"\n  actions={[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]}\n  onOpenChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu\n  label="Ride actions"\n  actions={[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]}\n  onOpenChange={() => undefined}\n  open\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Default open on",
  args: { defaultOpen: true },
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["defaultOpen"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu\n  label="Ride actions"\n  actions={[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]}\n  onOpenChange={() => undefined}\n  defaultOpen\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu\n  label="Ride actions"\n  actions={[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]}\n  onOpenChange={() => undefined}\n  disabled\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Keep open after action",
  args: { defaultOpen: true, closeOnSelect: false },
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["defaultOpen", "closeOnSelect"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu\n  label="Ride actions"\n  actions={[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]}\n  onOpenChange={() => undefined}\n  defaultOpen\n  closeOnSelect={false}\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Empty actions",
  args: { actions: [] },
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["actions"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu label="Ride actions" actions={[]} onOpenChange={() => undefined} />',
    },
  },
};
export const Example6: Story = {
  name: "Bounded menu",
  args: { maxMenuHeight: 96, defaultOpen: true },
  render: (args) => <InteractiveExample name="ContextMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ContextMenu",
      fields: [
        { name: "label", expression: '"Ride actions"' },
        {
          name: "actions",
          expression:
            '[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]',
        },
        { name: "onOpenChange", expression: "()=>undefined" },
      ],
      explicit: ["maxMenuHeight", "defaultOpen"],
      defaults: {
        defaultOpen: "false",
        disabled: "false",
        closeOnSelect: "true",
        maxMenuHeight: "320",
      },
      imports: 'import { ContextMenu } from "@orrb/pulse";',
      setup: "",
      code: '<ContextMenu\n  label="Ride actions"\n  actions={[{id:"save",label:"Save ride",onPress:()=>undefined},{id:"delete",label:"Delete saved ride",destructive:true,onPress:()=>undefined}]}\n  onOpenChange={() => undefined}\n  maxMenuHeight={96}\n  defaultOpen\n/>',
    },
  },
};
