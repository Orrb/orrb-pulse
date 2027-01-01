import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/ImageAnnotator",
  id: "organisms-markup-kit-imageannotator",
  component: getFixture("ImageAnnotator").component,
  args: { ...{ readOnly: false }, ...getFixture("ImageAnnotator").props },
  argTypes: {
    imageUri: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    readOnly: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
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
      table: { type: { summary: "MarkupMarker[] | undefined" } },
    },
    defaultMarkers: {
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
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((markers: MarkupMarker[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((markers: MarkupMarker[]) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-imageannotator",
    docs: {
      description: {
        component:
          "Combines marker placement, label editing, selection, removal and zoom without modifying the original image.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ImageAnnotator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageAnnotator",
      fields: [
        {
          name: "defaultMarkers",
          expression:
            '[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]',
        },
      ],
      explicit: [],
      defaults: { defaultMarkers: "[]", readOnly: "false" },
      imports: 'import { ImageAnnotator } from "@orrb/pulse";',
      setup: "",
      code: '<ImageAnnotator defaultMarkers={[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]} />',
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="ImageAnnotator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageAnnotator",
      fields: [
        {
          name: "defaultMarkers",
          expression:
            '[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]',
        },
      ],
      explicit: ["readOnly"],
      defaults: { defaultMarkers: "[]", readOnly: "false" },
      imports: 'import { ImageAnnotator } from "@orrb/pulse";',
      setup: "",
      code: '<ImageAnnotator\n  defaultMarkers={[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]}\n  readOnly\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Blank canvas",
  args: { defaultMarkers: [] },
  render: (args) => <InteractiveExample name="ImageAnnotator" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageAnnotator",
      fields: [
        {
          name: "defaultMarkers",
          expression:
            '[{id:"1",x:0.35,y:0.4,tool:"note",label:"Review point"}]',
        },
      ],
      explicit: ["defaultMarkers"],
      defaults: { defaultMarkers: "[]", readOnly: "false" },
      imports: 'import { ImageAnnotator } from "@orrb/pulse";',
      setup: "",
      code: "<ImageAnnotator defaultMarkers={[]} />",
    },
  },
};
