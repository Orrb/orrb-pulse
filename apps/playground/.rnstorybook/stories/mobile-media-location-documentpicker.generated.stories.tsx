import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/DocumentPicker",
  id: "mobile-media-location-documentpicker",
  component: getFixture("DocumentPicker").component,
  args: {
    ...{ label: "Choose document" },
    ...getFixture("DocumentPicker").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Choose document"' },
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
    pulseDocId: "mobile-media-location-documentpicker",
    docs: {
      description: {
        component:
          "Lets the user select a document using the supported device picker.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DocumentPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DocumentPicker",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onPick", expression: "() => undefined" },
        { name: "onError", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: { label: '"Choose document"' },
      imports: 'import { DocumentPicker } from "@orrb/pulse";',
      setup: "",
      code: '<DocumentPicker label="Book ride" onPick={() => undefined} onError={() => undefined} />',
    },
  },
};
