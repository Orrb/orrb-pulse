import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/EvidenceUploadV2",
  id: "organisms-evidence-kit-evidenceuploadv2",
  component: getFixture("EvidenceUploadV2").component,
  args: {
    ...{ readOnly: false, maxFiles: 8, allowCamera: true, allowGallery: true },
    ...getFixture("EvidenceUploadV2").props,
  },
  argTypes: {
    readOnly: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    maxFiles: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "8" },
      },
    },
    allowCamera: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    allowGallery: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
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
    pulseDocId: "organisms-evidence-kit-evidenceuploadv2",
    docs: {
      description: {
        component:
          "Collects evidence from native pickers, prevents exceeding the file limit, and reports picker errors.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EvidenceUploadV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadV2",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: [],
      defaults: {
        defaultFiles: "[]",
        readOnly: "false",
        maxFiles: "8",
        allowCamera: "true",
        allowGallery: "true",
      },
      imports: 'import { EvidenceUploadV2 } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceUploadV2\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="EvidenceUploadV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadV2",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["readOnly"],
      defaults: {
        defaultFiles: "[]",
        readOnly: "false",
        maxFiles: "8",
        allowCamera: "true",
        allowGallery: "true",
      },
      imports: 'import { EvidenceUploadV2 } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceUploadV2\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n  readOnly\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Empty",
  args: { defaultFiles: [] },
  render: (args) => <InteractiveExample name="EvidenceUploadV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadV2",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["defaultFiles"],
      defaults: {
        defaultFiles: "[]",
        readOnly: "false",
        maxFiles: "8",
        allowCamera: "true",
        allowGallery: "true",
      },
      imports: 'import { EvidenceUploadV2 } from "@orrb/pulse";',
      setup: "",
      code: "<EvidenceUploadV2 defaultFiles={[]} />",
    },
  },
};
export const Example3: Story = {
  name: "At limit",
  args: { maxFiles: 1 },
  render: (args) => <InteractiveExample name="EvidenceUploadV2" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EvidenceUploadV2",
      fields: [
        {
          name: "defaultFiles",
          expression:
            '[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]',
        },
      ],
      explicit: ["maxFiles"],
      defaults: {
        defaultFiles: "[]",
        readOnly: "false",
        maxFiles: "8",
        allowCamera: "true",
        allowGallery: "true",
      },
      imports: 'import { EvidenceUploadV2 } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<EvidenceUploadV2\n  defaultFiles={[{uri:sampleImage.uri,name:"Inspection photo",mimeType:"image/png"}]}\n  maxFiles={1}\n/>',
    },
  },
};
