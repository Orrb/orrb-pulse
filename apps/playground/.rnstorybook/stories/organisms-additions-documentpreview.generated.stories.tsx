import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/DocumentPreview",
  id: "organisms-additions-documentpreview",
  component: getFixture("DocumentPreview").component,
  args: { ...{}, ...getFixture("DocumentPreview").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onOpen: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    mimeType: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-documentpreview",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DocumentPreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DocumentPreview",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "onOpen", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DocumentPreview } from "@orrb/pulse";',
      setup: "",
      code: '<DocumentPreview name="Ananya Rao" onOpen={() => undefined} />',
    },
  },
};
