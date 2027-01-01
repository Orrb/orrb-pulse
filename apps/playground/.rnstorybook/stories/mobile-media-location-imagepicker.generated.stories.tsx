import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/ImagePicker",
  id: "mobile-media-location-imagepicker",
  component: getFixture("ImagePicker").component,
  args: { ...{ label: "Choose image" }, ...getFixture("ImagePicker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Choose image"' },
      },
    },
    onPick: {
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-imagepicker",
    docs: {
      description: {
        component:
          "Lets the user choose an image through the supported device picker.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ImagePicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImagePicker",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onPick", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { label: '"Choose image"' },
      imports: 'import { ImagePicker } from "@orrb/pulse";',
      setup: "",
      code: '<ImagePicker label="Book ride" onPick={() => undefined} onError={() => undefined} />',
    },
  },
};
