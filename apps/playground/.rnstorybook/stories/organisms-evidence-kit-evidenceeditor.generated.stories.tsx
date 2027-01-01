import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/EvidenceEditor",
  id: "organisms-evidence-kit-evidenceeditor",
  component: getFixture("EvidenceEditor").component,
  args: {
    ...{ defaultNote: "", readOnly: false },
    ...getFixture("EvidenceEditor").props,
  },
  argTypes: {
    file: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment", required: true },
      table: { type: { summary: "Attachment" } },
    },
    note: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    defaultNote: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '""' },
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
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((note: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((note: string) => void) | undefined" },
      },
    },
    onSave: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((note: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((note: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-evidence-kit-evidenceeditor",
    docs: {
      description: {
        component:
          "Previews a selected attachment and edits a separate evidence note without altering the original file.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EvidenceEditor" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceEditor",
      fields: [
        {
          name: "file",
          expression:
            '{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}',
        },
        { name: "defaultNote", expression: '"Verified on site"' },
        { name: "onSave", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { defaultNote: '""', readOnly: "false" },
      imports: 'import { EvidenceEditor } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceEditor\n  file={{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}}\n  defaultNote="Verified on site"\n  onSave={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="EvidenceEditor" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceEditor",
      fields: [
        {
          name: "file",
          expression:
            '{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}',
        },
        { name: "defaultNote", expression: '"Verified on site"' },
        { name: "onSave", expression: "()=>undefined" },
      ],
      explicit: ["readOnly"],
      defaults: { defaultNote: '""', readOnly: "false" },
      imports: 'import { EvidenceEditor } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceEditor\n  file={{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}}\n  defaultNote="Verified on site"\n  onSave={() => undefined}\n  readOnly\n/>',
    },
  },
};
