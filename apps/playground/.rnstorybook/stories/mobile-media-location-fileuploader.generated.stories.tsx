import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/FileUploader",
  id: "mobile-media-location-fileuploader",
  component: getFixture("FileUploader").component,
  args: { ...{}, ...getFixture("FileUploader").props },
  argTypes: {
    onUpload: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(file: Attachment) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(file: Attachment) => void" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(message: string) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(message: string) => void" },
      },
    },
    progress: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-fileuploader",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FileUploader" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FileUploader",
      fields: [
        { name: "onUpload", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { FileUploader } from "@orrb/pulse";',
      setup: "",
      code: "<FileUploader onUpload={() => undefined} onError={() => undefined} />",
    },
  },
};
