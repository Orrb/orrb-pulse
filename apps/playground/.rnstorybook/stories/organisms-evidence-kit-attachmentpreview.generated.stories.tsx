import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Evidence/AttachmentPreview",
  id: "organisms-evidence-kit-attachmentpreview",
  component: getFixture("AttachmentPreview").component,
  args: { ...{}, ...getFixture("AttachmentPreview").props },
  argTypes: {
    file: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment", required: true },
      table: { type: { summary: "Attachment" } },
    },
    text: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    renderDocument: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((file: Attachment) => React.ReactNode) | undefined",
        required: false,
      },
      table: {
        type: {
          summary: "((file: Attachment) => React.ReactNode) | undefined",
        },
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
    pulseDocId: "organisms-evidence-kit-attachmentpreview",
    docs: {
      description: {
        component:
          "Compatibility name for DocumentRenderer. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AttachmentPreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AttachmentPreview",
      fields: [
        {
          name: "file",
          expression:
            '{uri:sampleImage.uri,name:"Reference photo",mimeType:"image/png"}',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AttachmentPreview } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<AttachmentPreview file={{uri:sampleImage.uri,name:"Reference photo",mimeType:"image/png"}} />',
    },
  },
};
