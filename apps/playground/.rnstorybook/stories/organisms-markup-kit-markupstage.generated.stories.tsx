import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/MarkupStage",
  id: "organisms-markup-kit-markupstage",
  component: getFixture("MarkupStage").component,
  args: { ...{ tool: "pin", zoom: 1 }, ...getFixture("MarkupStage").props },
  argTypes: {
    selected: {
      control: "text",
      description: "Shows the selected state.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    imageUri: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    tool: {
      control: "select",
      options: ["note", "pin", "issue"],
      description: "",
      type: { name: "enum", value: ["note", "pin", "issue"], required: false },
      table: {
        type: { summary: "MarkupTool | undefined" },
        defaultValue: { summary: '"pin"' },
      },
    },
    zoom: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    markers: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "MarkupMarker[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "MarkupMarker[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string) => void) | undefined" },
      },
    },
    onAdd: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "((point: { x: number; y: number; tool: MarkupTool; }) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "((point: { x: number; y: number; tool: MarkupTool; }) => void) | undefined",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-markupstage",
    docs: {
      description: {
        component:
          "Displays an image or blank canvas with normalized marker locations, selection and a keyboard-accessible center-marker action.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MarkupStage" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MarkupStage",
      fields: [
        {
          name: "markers",
          expression:
            '[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]',
        },
        { name: "selected", expression: '"1"' },
        { name: "onSelect", expression: "()=>undefined" },
        { name: "onAdd", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { markers: "[]", tool: '"pin"', zoom: "1" },
      imports: 'import { MarkupStage } from "@orrb/pulse";',
      setup: "",
      code: '<MarkupStage\n  markers={[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]}\n  selected="1"\n  onSelect={() => undefined}\n  onAdd={() => undefined}\n/>',
    },
  },
};
