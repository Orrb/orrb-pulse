import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/EvidencePanel",
  id: "organisms-evidence-kit-evidencepanel",
  component: getFixture("EvidencePanel").component,
  args: { ...{ title: "Evidence" }, ...getFixture("EvidencePanel").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Evidence"' },
      },
    },
    readOnly: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    maxFiles: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    files: {
      control: false,
      description: "Controlled list of files. Omit to manage files locally.",
      type: {
        name: "other",
        value: "Attachment[] | undefined",
        required: false,
      },
      table: { type: { summary: "Attachment[] | undefined" } },
    },
    defaultFiles: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "Attachment[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "Attachment[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((files: Attachment[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((files: Attachment[]) => void) | undefined" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((message: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((message: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-evidence-kit-evidencepanel",
    docs: {
      description: {
        component:
          "Displays and manages a bounded list of evidence attachments, with a read-only mode.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EvidencePanel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidencePanel",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: [],
      defaults: { defaultFiles: "[]", title: '"Evidence"' },
      imports: 'import { EvidencePanel } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidencePanel\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="EvidencePanel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidencePanel",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["readOnly"],
      defaults: { defaultFiles: "[]", title: '"Evidence"' },
      imports: 'import { EvidencePanel } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidencePanel\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n  readOnly\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Empty",
  args: { defaultFiles: [] },
  render: (args) => <InteractiveExample name="EvidencePanel" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidencePanel",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["defaultFiles"],
      defaults: { defaultFiles: "[]", title: '"Evidence"' },
      imports: 'import { EvidencePanel } from "@orrb/pulse";',
      setup: "",
      code: "<EvidencePanel defaultFiles={[]} />",
    },
  },
};
