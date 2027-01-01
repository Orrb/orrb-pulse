import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/DocumentRenderer",
  id: "organisms-reference-workflows-documentrenderer",
  component: getFixture("DocumentRenderer").component,
  args: { ...{}, ...getFixture("DocumentRenderer").props },
  argTypes: {
    file: {
      control: false,
      description: "",
      type: { name: "other", value: "Attachment", required: true },
      table: { type: { summary: "Attachment" } },
    },
    text: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    renderDocument: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((file: Attachment) => React.ReactNode) | undefined",
        required: false,
      },
      table: {
        type: {
          summary: "((file: Attachment) => React.ReactNode) | undefined",
        },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((message: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((message: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-workflows-documentrenderer",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DocumentRenderer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DocumentRenderer",
      fields: [
        {
          name: "file",
          expression:
            '{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}',
        },
        { name: "text", expression: '"Meet near the security booth."' },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DocumentRenderer } from "@orrb/pulse";',
      setup: "",
      code: '<DocumentRenderer\n  file={{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}}\n  text="Meet near the security booth."\n/>',
    },
  },
};
