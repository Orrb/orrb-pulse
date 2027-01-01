import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/MarkupPanel",
  id: "organisms-markup-kit-markuppanel",
  component: getFixture("MarkupPanel").component,
  args: { ...{}, ...getFixture("MarkupPanel").props },
  argTypes: {
    selected: {
      control: "text",
      description: "Shows the selected state.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    onRemove: {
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-markuppanel",
    docs: {
      description: {
        component: "Displays annotations with selection and optional removal.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MarkupPanel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MarkupPanel",
      fields: [
        {
          name: "markers",
          expression:
            '[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]',
        },
        { name: "selected", expression: '"1"' },
        { name: "onSelect", expression: "()=>undefined" },
        { name: "onRemove", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { markers: "[]" },
      imports: 'import { MarkupPanel } from "@orrb/pulse";',
      setup: "",
      code: '<MarkupPanel\n  markers={[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]}\n  selected="1"\n  onSelect={() => undefined}\n  onRemove={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Empty",
  args: { markers: [] },
  render: (args) => <InteractiveExample name="MarkupPanel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MarkupPanel",
      fields: [
        {
          name: "markers",
          expression:
            '[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]',
        },
        { name: "selected", expression: '"1"' },
        { name: "onSelect", expression: "()=>undefined" },
        { name: "onRemove", expression: "()=>undefined" },
      ],
      explicit: ["markers"],
      defaults: { markers: "[]" },
      imports: 'import { MarkupPanel } from "@orrb/pulse";',
      setup: "",
      code: '<MarkupPanel markers={[]} selected="1" onSelect={() => undefined} onRemove={() => undefined} />',
    },
  },
};
