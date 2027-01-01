import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/EvidenceFloatingPanel",
  id: "organisms-evidence-kit-evidencefloatingpanel",
  component: getFixture("EvidenceFloatingPanel").component,
  args: {
    ...{ title: "Evidence" },
    ...getFixture("EvidenceFloatingPanel").props,
  },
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
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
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
      table: { type: { summary: "Attachment[] | undefined" } },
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
    pulseDocId: "organisms-evidence-kit-evidencefloatingpanel",
    docs: {
      description: {
        component:
          "Displays evidence in a bottom sheet while preserving the underlying task context.",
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
    <InteractiveExample name="EvidenceFloatingPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EvidenceFloatingPanel",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: [],
      defaults: { title: '"Evidence"' },
      imports: 'import { EvidenceFloatingPanel } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceFloatingPanel\n  open\n  onClose={() => undefined}\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => (
    <InteractiveExample name="EvidenceFloatingPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EvidenceFloatingPanel",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["open"],
      defaults: { title: '"Evidence"' },
      imports: 'import { EvidenceFloatingPanel } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceFloatingPanel\n  open\n  onClose={() => undefined}\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => (
    <InteractiveExample name="EvidenceFloatingPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "EvidenceFloatingPanel",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["readOnly"],
      defaults: { title: '"Evidence"' },
      imports: 'import { EvidenceFloatingPanel } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceFloatingPanel\n  open\n  onClose={() => undefined}\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n  readOnly\n/>',
    },
  },
};
