import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/CameraPicker",
  id: "mobile-media-location-camerapicker",
  component: getFixture("CameraPicker").component,
  args: { ...{ label: "Take photo" }, ...getFixture("CameraPicker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Take photo"' },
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
    pulseDocId: "mobile-media-location-camerapicker",
    docs: {
      description: { component: "Camera Picker using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CameraPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CameraPicker",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onPick", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { label: '"Take photo"' },
      imports: 'import { CameraPicker } from "@orrb/pulse";',
      setup: "",
      code: '<CameraPicker label="Book ride" onPick={() => undefined} onError={() => undefined} />',
    },
  },
};
