import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/DraggableListItem",
  id: "organisms-reference-patterns-draggablelistitem",
  component: getFixture("DraggableListItem").component,
  args: {
    ...{
      label: "Draggable item",
      axis: "both",
      disabled: false,
      step: 16,
      showControls: true,
    },
    ...getFixture("DraggableListItem").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Draggable item"' },
      },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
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
    axis: {
      control: "select",
      options: ["x", "y", "both"],
      description: "",
      type: { name: "enum", value: ["x", "y", "both"], required: false },
      table: {
        type: { summary: '"x" | "y" | "both" | undefined' },
        defaultValue: { summary: '"both"' },
      },
    },
    step: {
      control: "number",
      description: "Increment between values.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "16" },
      },
    },
    showControls: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    position: {
      control: false,
      description: "",
      type: { name: "other", value: "Point | undefined", required: false },
      table: { type: { summary: "Point | undefined" } },
    },
    defaultPosition: {
      control: false,
      description: "",
      type: { name: "other", value: "Point | undefined", required: false },
      table: {
        type: { summary: "Point | undefined" },
        defaultValue: { summary: "zero" },
      },
    },
    bounds: {
      control: false,
      description: "",
      type: { name: "other", value: "Bounds | undefined", required: false },
      table: {
        type: { summary: "Bounds | undefined" },
        defaultValue: { summary: "defaultBounds" },
      },
    },
    onDragStart: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
    onDrag: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((position: Point) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((position: Point) => void) | undefined" },
      },
    },
    onDragEnd: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((position: Point) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((position: Point) => void) | undefined" },
      },
    },
    onDragCancel: {
      control: false,
      description:
        "Fired when the OS interrupts a drag; no position is committed.",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
    onPositionChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((position: Point) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((position: Point) => void) | undefined" },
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
    pulseDocId: "organisms-reference-patterns-draggablelistitem",
    docs: {
      description: {
        component:
          "Compatibility name for DraggableItem. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DraggableListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DraggableListItem",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "bounds", expression: "{minX:-40,maxX:40,minY:-30,maxY:30}" },
        { name: "style", expression: "{height:120}" },
      ],
      explicit: [],
      defaults: {
        label: '"Draggable item"',
        defaultPosition: "zero",
        bounds: "defaultBounds",
        axis: '"both"',
        disabled: "false",
        step: "16",
        showControls: "true",
      },
      imports:
        'import { DraggableListItem } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<DraggableListItem\n  bounds={{minX:-40,maxX:40,minY:-30,maxY:30}}\n  style={{height:120}}\n>\n  <Text>Your morning commute</Text>\n</DraggableListItem>",
    },
  },
};
export const Example1: Story = {
  name: "Axis: X",
  args: { axis: "x" },
  render: (args) => <InteractiveExample name="DraggableListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DraggableListItem",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "bounds", expression: "{minX:-40,maxX:40,minY:-30,maxY:30}" },
        { name: "style", expression: "{height:120}" },
      ],
      explicit: ["axis"],
      defaults: {
        label: '"Draggable item"',
        defaultPosition: "zero",
        bounds: "defaultBounds",
        axis: '"both"',
        disabled: "false",
        step: "16",
        showControls: "true",
      },
      imports:
        'import { DraggableListItem } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<DraggableListItem\n  bounds={{minX:-40,maxX:40,minY:-30,maxY:30}}\n  style={{height:120}}\n  axis="x"\n>\n  <Text>Your morning commute</Text>\n</DraggableListItem>',
    },
  },
};
export const Example2: Story = {
  name: "Axis: Y",
  args: { axis: "y" },
  render: (args) => <InteractiveExample name="DraggableListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DraggableListItem",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "bounds", expression: "{minX:-40,maxX:40,minY:-30,maxY:30}" },
        { name: "style", expression: "{height:120}" },
      ],
      explicit: ["axis"],
      defaults: {
        label: '"Draggable item"',
        defaultPosition: "zero",
        bounds: "defaultBounds",
        axis: '"both"',
        disabled: "false",
        step: "16",
        showControls: "true",
      },
      imports:
        'import { DraggableListItem } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<DraggableListItem\n  bounds={{minX:-40,maxX:40,minY:-30,maxY:30}}\n  style={{height:120}}\n  axis="y"\n>\n  <Text>Your morning commute</Text>\n</DraggableListItem>',
    },
  },
};
export const Example3: Story = {
  name: "Axis: Both",
  args: { axis: "both" },
  render: (args) => <InteractiveExample name="DraggableListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DraggableListItem",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "bounds", expression: "{minX:-40,maxX:40,minY:-30,maxY:30}" },
        { name: "style", expression: "{height:120}" },
      ],
      explicit: ["axis"],
      defaults: {
        label: '"Draggable item"',
        defaultPosition: "zero",
        bounds: "defaultBounds",
        axis: '"both"',
        disabled: "false",
        step: "16",
        showControls: "true",
      },
      imports:
        'import { DraggableListItem } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<DraggableListItem\n  bounds={{minX:-40,maxX:40,minY:-30,maxY:30}}\n  style={{height:120}}\n  axis="both"\n>\n  <Text>Your morning commute</Text>\n</DraggableListItem>',
    },
  },
};
export const Example4: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="DraggableListItem" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DraggableListItem",
      fields: [
        { name: "children", expression: "exampleNode" },
        { name: "bounds", expression: "{minX:-40,maxX:40,minY:-30,maxY:30}" },
        { name: "style", expression: "{height:120}" },
      ],
      explicit: ["disabled"],
      defaults: {
        label: '"Draggable item"',
        defaultPosition: "zero",
        bounds: "defaultBounds",
        axis: '"both"',
        disabled: "false",
        step: "16",
        showControls: "true",
      },
      imports:
        'import { DraggableListItem } from "@orrb/pulse";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: "<DraggableListItem\n  bounds={{minX:-40,maxX:40,minY:-30,maxY:30}}\n  style={{height:120}}\n  disabled\n>\n  <Text>Your morning commute</Text>\n</DraggableListItem>",
    },
  },
};
