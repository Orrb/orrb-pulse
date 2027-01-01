import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/RichTextEditor",
  id: "organisms-reference-workflows-richtexteditor",
  component: getFixture("RichTextEditor").component,
  args: {
    ...{ readOnly: false, placeholder: "Write a note", maxBlocks: 30 },
    ...getFixture("RichTextEditor").props,
  },
  argTypes: {
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: {
        name: "other",
        value: "RichTextBlock[] | undefined",
        required: false,
      },
      table: { type: { summary: "RichTextBlock[] | undefined" } },
    },
    placeholder: {
      control: "text",
      description: "Hint shown when the field is empty.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Write a note"' },
      },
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
    maxBlocks: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "30" },
      },
    },
    defaultValue: {
      control: false,
      description: "Initial value for uncontrolled use.",
      type: {
        name: "other",
        value: "RichTextBlock[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "RichTextBlock[] | undefined" },
        defaultValue: { summary: '[{ type: "paragraph", text: "" }]' },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((blocks: RichTextBlock[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((blocks: RichTextBlock[]) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-workflows-richtexteditor",
    docs: {
      description: { component: "Rich Text Editor using the supplied value." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RichTextEditor" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RichTextEditor",
      fields: [
        {
          name: "defaultValue",
          expression:
            '[{type:"heading",text:"Pickup instructions"},{type:"paragraph",text:"Meet near the security booth."}]',
        },
      ],
      explicit: [],
      defaults: {
        defaultValue: '[{ type: "paragraph", text: "" }]',
        readOnly: "false",
        placeholder: '"Write a note"',
        maxBlocks: "30",
      },
      imports: 'import { RichTextEditor } from "@orrb/pulse";',
      setup: "",
      code: '<RichTextEditor\n  defaultValue={[{type:"heading",text:"Pickup instructions"},{type:"paragraph",text:"Meet near the security booth."}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="RichTextEditor" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RichTextEditor",
      fields: [
        {
          name: "defaultValue",
          expression:
            '[{type:"heading",text:"Pickup instructions"},{type:"paragraph",text:"Meet near the security booth."}]',
        },
      ],
      explicit: ["readOnly"],
      defaults: {
        defaultValue: '[{ type: "paragraph", text: "" }]',
        readOnly: "false",
        placeholder: '"Write a note"',
        maxBlocks: "30",
      },
      imports: 'import { RichTextEditor } from "@orrb/pulse";',
      setup: "",
      code: '<RichTextEditor\n  defaultValue={[{type:"heading",text:"Pickup instructions"},{type:"paragraph",text:"Meet near the security booth."}]}\n  readOnly\n/>',
    },
  },
};
