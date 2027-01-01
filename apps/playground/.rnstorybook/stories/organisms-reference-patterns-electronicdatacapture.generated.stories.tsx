import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/ElectronicDataCapture",
  id: "organisms-reference-patterns-electronicdatacapture",
  component: getFixture("ElectronicDataCapture").component,
  args: {
    ...{ submitLabel: "Save", loading: false },
    ...getFixture("ElectronicDataCapture").props,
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
    pulseDocId: "organisms-reference-patterns-electronicdatacapture",
    docs: {
      description: {
        component:
          "Compatibility name for FormPage. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="ElectronicDataCapture" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ElectronicDataCapture",
      fields: [
        { name: "title", expression: '"Ride notes"' },
        {
          name: "fields",
          expression: '[{key:"pickup",label:"Pickup notes",required:true}]',
        },
        { name: "onSubmit", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        defaultValues: "{}",
        submitLabel: '"Save"',
        loading: "false",
      },
      imports: 'import { ElectronicDataCapture } from "@orrb/pulse";',
      setup: "",
      code: '<ElectronicDataCapture\n  title="Ride notes"\n  fields={[{key:"pickup",label:"Pickup notes",required:true}]}\n  onSubmit={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => (
    <InteractiveExample name="ElectronicDataCapture" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "ElectronicDataCapture",
      fields: [
        { name: "title", expression: '"Ride notes"' },
        {
          name: "fields",
          expression: '[{key:"pickup",label:"Pickup notes",required:true}]',
        },
        { name: "onSubmit", expression: "()=>undefined" },
      ],
      explicit: ["loading"],
      defaults: {
        defaultValues: "{}",
        submitLabel: '"Save"',
        loading: "false",
      },
      imports: 'import { ElectronicDataCapture } from "@orrb/pulse";',
      setup: "",
      code: '<ElectronicDataCapture\n  title="Ride notes"\n  fields={[{key:"pickup",label:"Pickup notes",required:true}]}\n  onSubmit={() => undefined}\n  loading\n/>',
    },
  },
};
