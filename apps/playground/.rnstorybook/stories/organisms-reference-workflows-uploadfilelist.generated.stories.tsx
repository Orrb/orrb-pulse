import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/UploadFileList",
  id: "organisms-reference-workflows-uploadfilelist",
  component: getFixture("UploadFileList").component,
  args: { ...{}, ...getFixture("UploadFileList").props },
  argTypes: {
    files: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment[]", required: true },
      table: { type: { summary: "Attachment[]" } },
    },
    onRemove: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((uri: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((uri: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-workflows-uploadfilelist",
    docs: {
      description: {
        component:
          "Compatibility name for AttachmentList. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="UploadFileList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "UploadFileList",
      fields: [
        {
          name: "files",
          expression:
            '[{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { UploadFileList } from "@orrb/pulse";',
      setup: "",
      code: '<UploadFileList\n  files={[{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}]}\n/>',
    },
  },
};
