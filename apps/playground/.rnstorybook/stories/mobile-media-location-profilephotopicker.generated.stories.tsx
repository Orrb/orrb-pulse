import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/ProfilePhotoPicker",
  id: "mobile-media-location-profilephotopicker",
  component: getFixture("ProfilePhotoPicker").component,
  args: { ...{}, ...getFixture("ProfilePhotoPicker").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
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
    photo: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment | undefined", required: false },
      table: { type: { summary: "Attachment | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-profilephotopicker",
    docs: {
      description: {
        component: "Profile Photo Picker using the supplied label.",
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
    <InteractiveExample name="ProfilePhotoPicker" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ProfilePhotoPicker",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onPick", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ProfilePhotoPicker } from "@orrb/pulse";',
      setup: "",
      code: '<ProfilePhotoPicker label="Book ride" onPick={() => undefined} onError={() => undefined} />',
    },
  },
};
