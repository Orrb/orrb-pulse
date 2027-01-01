import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/Edit",
  id: "organisms-reference-patterns-edit",
  component: getFixture("Edit").component,
  args: { ...{}, ...getFixture("Edit").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    fields: {
      control: false,
      description: "",
      type: { name: "other", value: "NativeFormField[]", required: true },
      table: { type: { summary: "NativeFormField[]" } },
    },
    submitLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    values: {
      control: false,
      description: "",
      type: { name: "other", value: "FormValue | undefined", required: false },
      table: { type: { summary: "FormValue | undefined" } },
    },
    defaultValues: {
      control: false,
      description: "",
      type: { name: "other", value: "FormValue | undefined", required: false },
      table: { type: { summary: "FormValue | undefined" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((values: FormValue) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((values: FormValue) => void) | undefined" },
      },
    },
    onSubmit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((values: FormValue) => void | Promise<void>) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary: "((values: FormValue) => void | Promise<void>) | undefined",
        },
      },
    },
    onCancel: {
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-edit",
    docs: {
      description: { component: "Edit using the supplied title, fields." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Edit" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Edit",
      fields: [
        { name: "title", expression: '"Edit ride"' },
        {
          name: "fields",
          expression: '[{key:"pickup",label:"Pickup",required:true}]',
        },
        { name: "defaultValues", expression: '{pickup:"Cyber Towers"}' },
        { name: "onSubmit", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { Edit } from "@orrb/pulse";',
      setup: "",
      code: '<Edit\n  title="Edit ride"\n  fields={[{key:"pickup",label:"Pickup",required:true}]}\n  defaultValues={{pickup:"Cyber Towers"}}\n  onSubmit={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="Edit" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Edit",
      fields: [
        { name: "title", expression: '"Edit ride"' },
        {
          name: "fields",
          expression: '[{key:"pickup",label:"Pickup",required:true}]',
        },
        { name: "defaultValues", expression: '{pickup:"Cyber Towers"}' },
        { name: "onSubmit", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: {},
      imports: 'import { Edit } from "@orrb/pulse";',
      setup: "",
      code: '<Edit\n  title="Edit ride"\n  fields={[{key:"pickup",label:"Pickup",required:true}]}\n  defaultValues={{pickup:"Cyber Towers"}}\n  onSubmit={() => undefined}\n  loading\n/>',
    },
  },
};
