import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/MediaPreview",
  id: "molecules-display-mediapreview",
  component: getFixture("MediaPreview").component,
  args: { ...{}, ...getFixture("MediaPreview").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    source: {
      control: false,
      description: "",
      type: { name: "other", value: "ImageSourcePropType", required: true },
      table: { type: { summary: "ImageSourcePropType" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-mediapreview",
    docs: {
      description: {
        component:
          "Compatibility name for ImageViewer. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MediaPreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MediaPreview",
      fields: [
        { name: "source", expression: "sampleImage" },
        { name: "label", expression: '"Book ride"' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { MediaPreview } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<MediaPreview source={sampleImage} label="Book ride" />',
    },
  },
};
