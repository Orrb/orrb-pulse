import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/FormPage",
  id: "organisms-reference-patterns-formpage",
  component: getFixture("FormPage").component,
  args: {
    ...{ submitLabel: "Save", loading: false },
    ...getFixture("FormPage").props,
  },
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
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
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
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Save"' },
      },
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
      table: {
        type: { summary: "FormValue | undefined" },
        defaultValue: { summary: "{}" },
      },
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
    pulseDocId: "organisms-reference-patterns-formpage",
    docs: {
      description: { component: "Form Page using the supplied title, fields." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FormPage" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FormPage",
      fields: [
        { name: "title", expression: '"Ride preferences"' },
        {
          name: "fields",
          expression:
            '[{key:"pickup",label:"Pickup",required:true},{key:"note",label:"Note",multiline:true}]',
        },
        { name: "defaultValues", expression: '{pickup:"Cyber Towers"}' },
        { name: "onSubmit", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        defaultValues: "{}",
        submitLabel: '"Save"',
        loading: "false",
      },
      imports: 'import { FormPage } from "@orrb/pulse";',
      setup: "",
      code: '<FormPage\n  title="Ride preferences"\n  fields={[{key:"pickup",label:"Pickup",required:true},{key:"note",label:"Note",multiline:true}]}\n  defaultValues={{pickup:"Cyber Towers"}}\n  onSubmit={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="FormPage" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FormPage",
      fields: [
        { name: "title", expression: '"Ride preferences"' },
        {
          name: "fields",
          expression:
            '[{key:"pickup",label:"Pickup",required:true},{key:"note",label:"Note",multiline:true}]',
        },
        { name: "defaultValues", expression: '{pickup:"Cyber Towers"}' },
        { name: "onSubmit", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: {
        defaultValues: "{}",
        submitLabel: '"Save"',
        loading: "false",
      },
      imports: 'import { FormPage } from "@orrb/pulse";',
      setup: "",
      code: '<FormPage\n  title="Ride preferences"\n  fields={[{key:"pickup",label:"Pickup",required:true},{key:"note",label:"Note",multiline:true}]}\n  defaultValues={{pickup:"Cyber Towers"}}\n  onSubmit={() => undefined}\n  loading\n/>',
    },
  },
};
