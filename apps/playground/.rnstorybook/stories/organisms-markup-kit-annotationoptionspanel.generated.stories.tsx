import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/AnnotationOptionsPanel",
  id: "organisms-markup-kit-annotationoptionspanel",
  component: getFixture("AnnotationOptionsPanel").component,
  args: { ...{}, ...getFixture("AnnotationOptionsPanel").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    tool: {
      control: "select",
      options: ["note", "pin", "issue"],
      description: "",
      type: { name: "enum", value: ["note", "pin", "issue"], required: false },
      table: { type: { summary: "MarkupTool | undefined" } },
    },
    onToolChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((tool: MarkupTool) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((tool: MarkupTool) => void) | undefined" },
      },
    },
    onLabelChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((label: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((label: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-annotationoptionspanel",
    docs: {
      description: {
        component:
          "Selects a marker type and sets the label for the next annotation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="AnnotationOptionsPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AnnotationOptionsPanel",
      fields: [
        { name: "label", expression: '"Review point"' },
        { name: "tool", expression: '"note"' },
        { name: "onLabelChange", expression: "()=>undefined" },
        { name: "onToolChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AnnotationOptionsPanel } from "@orrb/pulse";',
      setup: "",
      code: '<AnnotationOptionsPanel\n  label="Review point"\n  tool="note"\n  onLabelChange={() => undefined}\n  onToolChange={() => undefined}\n/>',
    },
  },
};
