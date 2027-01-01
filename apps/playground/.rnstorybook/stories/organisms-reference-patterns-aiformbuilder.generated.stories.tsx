import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/AIFormBuilder",
  id: "organisms-reference-patterns-aiformbuilder",
  component: getFixture("AIFormBuilder").component,
  args: { ...{}, ...getFixture("AIFormBuilder").props },
  argTypes: {
    onGenerate: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(prompt: string) => Promise<NativeFormField[]>",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(prompt: string) => Promise<NativeFormField[]>" },
      },
    },
    fields: {
      control: false,
      description: "",
      type: { name: "other", value: "NativeFormField[]", required: true },
      table: { type: { summary: "NativeFormField[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "(fields: NativeFormField[]) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(fields: NativeFormField[]) => void" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-aiformbuilder",
    docs: {
      description: { component: "AI Form Builder using the supplied fields." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AIFormBuilder" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AIFormBuilder",
      fields: [
        {
          name: "fields",
          expression: '[{key:"pickup",label:"Pickup",required:true}]',
        },
        {
          name: "onGenerate",
          expression:
            'async()=>[{key:"destination",label:"Destination",required:true}]',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AIFormBuilder } from "@orrb/pulse";',
      setup: "",
      code: '<AIFormBuilder\n  fields={[{key:"pickup",label:"Pickup",required:true}]}\n  onGenerate={async()=>[{key:"destination",label:"Destination",required:true}]}\n  onChange={() => undefined}\n/>',
    },
  },
};
