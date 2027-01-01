import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Communication/MessageAttachment",
  id: "rides-messageattachment",
  component: getFixture("MessageAttachment").component,
  args: { ...{}, ...getFixture("MessageAttachment").props },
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
    pulseDocId: "rides-messageattachment",
    docs: {
      description: {
        component:
          "Compatibility name for AttachmentCard. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MessageAttachment" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MessageAttachment",
      fields: [
        {
          name: "file",
          expression:
            '{"name":"Ananya Rao","uri":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=="}',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MessageAttachment } from "@orrb/pulse-rides";',
      setup: "",
      code: '<MessageAttachment\n  file={{"name":"Ananya Rao","uri":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg=="}}\n/>',
    },
  },
};
