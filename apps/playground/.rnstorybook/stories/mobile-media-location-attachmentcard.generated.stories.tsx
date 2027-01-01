import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/AttachmentCard",
  id: "mobile-media-location-attachmentcard",
  component: getFixture("AttachmentCard").component,
  args: { ...{}, ...getFixture("AttachmentCard").props },
  argTypes: {
    file: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment", required: true },
      table: { type: { summary: "Attachment" } },
    },
    onRemove: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
    onOpen: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((file: Attachment) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((file: Attachment) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-attachmentcard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AttachmentCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AttachmentCard",
      fields: [
        {
          name: "file",
          expression:
            '{"name":"Ananya Rao","uri":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=="}',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AttachmentCard } from "@orrb/pulse";',
      setup: "",
      code: '<AttachmentCard\n  file={{"name":"Ananya Rao","uri":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=="}}\n/>',
    },
  },
};
