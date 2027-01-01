import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/RichTextViewer",
  id: "organisms-additions-richtextviewer",
  component: getFixture("RichTextViewer").component,
  args: { ...{}, ...getFixture("RichTextViewer").props },
  argTypes: {
    blocks: {
      control: false,
      description: "",
      type: { name: "other", value: "RichTextBlock[]", required: true },
      table: { type: { summary: "RichTextBlock[]" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-additions-richtextviewer",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RichTextViewer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RichTextViewer",
      fields: [
        {
          name: "blocks",
          expression: '[{"type":"heading","text":"Your ride is ready"}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { RichTextViewer } from "@orrb/pulse";',
      setup: "",
      code: '<RichTextViewer blocks={[{"type":"heading","text":"Your ride is ready"}]} />',
    },
  },
};
