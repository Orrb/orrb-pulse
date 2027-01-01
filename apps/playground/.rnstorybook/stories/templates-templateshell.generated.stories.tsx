import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/TemplateShell",
  id: "templates-templateshell",
  component: getFixture("TemplateShell").component,
  args: {
    ...{ section: true, stickToEnd: false },
    ...getFixture("TemplateShell").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    section: {
      control: "boolean",
      description:
        "Wraps the content in a SectionCard; disable only for full-bleed content.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    stickToEnd: {
      control: "boolean",
      description:
        "Scrolls to the newest content as it grows, for conversations.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    onBack: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(() => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "(() => void) | undefined" },
      },
    },
    footer: {
      control: false,
      description: "",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-templateshell",
    docs: {
      description: {
        component: "Template Shell using the supplied title, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="TemplateShell" args={args} />,
  parameters: {
    pulseUsage: {
      name: "TemplateShell",
      fields: [
        { name: "title", expression: '"Your upcoming commute"' },
        { name: "children", expression: "exampleNode" },
      ],
      explicit: [],
      defaults: { section: "true", stickToEnd: "false" },
      imports:
        'import { TemplateShell } from "@orrb/pulse-rides";\nimport { Text } from "@orrb/pulse";',
      setup: "",
      code: '<TemplateShell title="Your upcoming commute"><Text>Your morning commute</Text></TemplateShell>',
    },
  },
};
