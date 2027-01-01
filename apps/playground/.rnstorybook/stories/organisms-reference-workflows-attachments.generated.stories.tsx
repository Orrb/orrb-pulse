import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/Attachments",
  id: "organisms-reference-workflows-attachments",
  component: getFixture("Attachments").component,
  args: {
    ...{ readOnly: false, maxFiles: 10 },
    ...getFixture("Attachments").props,
  },
  argTypes: {
    readOnly: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    maxFiles: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "10" },
      },
    },
    progress: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    files: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "Attachment[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "Attachment[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((files: Attachment[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((files: Attachment[]) => void) | undefined" },
      },
    },
    onAdd: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((file: Attachment) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((file: Attachment) => void) | undefined" },
      },
    },
    onRemove: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((uri: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((uri: string) => void) | undefined" },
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
    pulseDocId: "organisms-reference-workflows-attachments",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Attachments" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Attachments",
      fields: [
        {
          name: "files",
          expression:
            '[{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}]',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { files: "[]", readOnly: "false", maxFiles: "10" },
      imports: 'import { Attachments } from "@orrb/pulse";',
      setup: "",
      code: '<Attachments\n  files={[{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}]}\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Read only on",
  args: { readOnly: true },
  render: (args) => <InteractiveExample name="Attachments" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Attachments",
      fields: [
        {
          name: "files",
          expression:
            '[{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}]',
        },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["readOnly"],
      defaults: { files: "[]", readOnly: "false", maxFiles: "10" },
      imports: 'import { Attachments } from "@orrb/pulse";',
      setup: "",
      code: '<Attachments\n  files={[{name:"Journey notes.txt",uri:"https://example.invalid/notes.txt",mimeType:"text/plain"}]}\n  onChange={() => undefined}\n  readOnly\n/>',
    },
  },
};
