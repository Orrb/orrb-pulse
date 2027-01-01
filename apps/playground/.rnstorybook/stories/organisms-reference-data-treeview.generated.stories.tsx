import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Data/TreeView",
  id: "organisms-reference-data-treeview",
  component: getFixture("TreeView").component,
  args: {
    ...{ multiSelect: false, searchable: true },
    ...getFixture("TreeView").props,
  },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: { name: "other", value: "TreeNode[]", required: true },
      table: { type: { summary: "TreeNode[]" } },
    },
    multiSelect: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    checkBox: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    radioButton: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    editableItemId: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    inlineEditHelperText: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    inlineEditPlaceholder: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    searchable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    expandedItems: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: { type: { summary: "string[] | undefined" } },
    },
    defaultExpandedItems: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: {
        type: { summary: "string[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    selectedItems: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: { type: { summary: "string[] | undefined" } },
    },
    defaultSelectedItems: {
      control: false,
      description: "",
      type: { name: "other", value: "string[] | undefined", required: false },
      table: {
        type: { summary: "string[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    callbackSaveEdit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string, value: string) => void) | undefined",
        required: false,
      },
      table: {
        type: { summary: "((id: string, value: string) => void) | undefined" },
      },
    },
    callbackCancelEdit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: { type: { summary: "((id: string) => void) | undefined" } },
    },
    endAdornment: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((node: TreeNode) => React.ReactNode) | undefined",
        required: false,
      },
      table: {
        type: { summary: "((node: TreeNode) => React.ReactNode) | undefined" },
      },
    },
    actions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((node: TreeNode) => React.ReactNode) | undefined",
        required: false,
      },
      table: {
        type: { summary: "((node: TreeNode) => React.ReactNode) | undefined" },
      },
    },
    handleClickNode: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: { type: { summary: "((id: string) => void) | undefined" } },
    },
    onExpandedItemsChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((ids: string[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((ids: string[]) => void) | undefined" },
      },
    },
    onSelectedItemsChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((ids: string[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((ids: string[]) => void) | undefined" },
      },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((node: TreeNode) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((node: TreeNode) => void) | undefined" },
      },
    },
    onAdd: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((parent: TreeNode) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((parent: TreeNode) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-data-treeview",
    docs: { description: { component: "Tree View using the supplied items." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TreeView" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TreeView",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}]',
        },
        { name: "defaultExpandedItems", expression: '["routes"]' },
      ],
      explicit: [],
      defaults: {
        defaultExpandedItems: "[]",
        defaultSelectedItems: "[]",
        multiSelect: "false",
        searchable: "true",
      },
      imports: 'import { TreeView } from "@orrb/pulse";',
      setup: "",
      code: '<TreeView\n  items={[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}]}\n  defaultExpandedItems={["routes"]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Multi select on",
  args: { multiSelect: true },
  render: (args) => <InteractiveExample name="TreeView" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TreeView",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}]',
        },
        { name: "defaultExpandedItems", expression: '["routes"]' },
      ],
      explicit: ["multiSelect"],
      defaults: {
        defaultExpandedItems: "[]",
        defaultSelectedItems: "[]",
        multiSelect: "false",
        searchable: "true",
      },
      imports: 'import { TreeView } from "@orrb/pulse";',
      setup: "",
      code: '<TreeView\n  items={[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}]}\n  defaultExpandedItems={["routes"]}\n  multiSelect\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Searchable off",
  args: { searchable: false },
  render: (args) => <InteractiveExample name="TreeView" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TreeView",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}]',
        },
        { name: "defaultExpandedItems", expression: '["routes"]' },
      ],
      explicit: ["searchable"],
      defaults: {
        defaultExpandedItems: "[]",
        defaultSelectedItems: "[]",
        multiSelect: "false",
        searchable: "true",
      },
      imports: 'import { TreeView } from "@orrb/pulse";',
      setup: "",
      code: '<TreeView\n  items={[{id:"routes",label:"Saved routes",children:[{id:"morning",label:"Morning ride"},{id:"evening",label:"Evening ride"}]},{id:"work",label:"Office locations"}]}\n  defaultExpandedItems={["routes"]}\n  searchable={false}\n/>',
    },
  },
};
