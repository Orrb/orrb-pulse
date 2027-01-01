import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/FileTypeIcon",
  id: "mobile-media-location-filetypeicon",
  component: getFixture("FileTypeIcon").component,
  args: { ...{}, ...getFixture("FileTypeIcon").props },
  argTypes: {
    mimeType: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-filetypeicon",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FileTypeIcon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FileTypeIcon",
      fields: [],
      explicit: [],
      defaults: {},
      imports: 'import { FileTypeIcon } from "@orrb/pulse";',
      setup: "",
      code: "<FileTypeIcon />",
    },
  },
};
