import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/AttachmentList",
  id: "mobile-media-location-attachmentlist",
  component: getFixture("AttachmentList").component,
  args: { ...{}, ...getFixture("AttachmentList").props },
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
    pulseDocId: "mobile-media-location-attachmentlist",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AttachmentList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AttachmentList",
      fields: [
        {
          name: "files",
          expression:
            '[{"name":"Ananya Rao","uri":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=="}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AttachmentList } from "@orrb/pulse";',
      setup: "",
      code: '<AttachmentList\n  files={[{"name":"Ananya Rao","uri":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=="}]}\n/>',
    },
  },
};
