import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/LocationPicker",
  id: "mobile-media-location-locationpicker",
  component: getFixture("LocationPicker").component,
  args: { ...{}, ...getFixture("LocationPicker").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    query: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    results: {
      control: false,
      description: "",
      type: { name: "other", value: "LocationPlace[]", required: true },
      table: { type: { summary: "LocationPlace[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(p: LocationPlace) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(p: LocationPlace) => void" },
      },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-locationpicker",
    docs: {
      description: { component: "Location Picker using the supplied title." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="LocationPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LocationPicker",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "query", expression: '"Adyar"' },
        {
          name: "results",
          expression: '[{id:"1",label:"Adyar",address:"Chennai"}]',
        },
        { name: "onChange", expression: "()=>undefined" },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { LocationPicker } from "@orrb/pulse";',
      setup: "",
      code: '<LocationPicker\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  query="Adyar"\n  results={[{id:"1",label:"Adyar",address:"Chennai"}]}\n  onChange={() => undefined}\n  onSelect={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="LocationPicker" args={args} />,
  parameters: {
    pulseUsage: {
      name: "LocationPicker",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Example sheet"' },
        { name: "query", expression: '"Adyar"' },
        {
          name: "results",
          expression: '[{id:"1",label:"Adyar",address:"Chennai"}]',
        },
        { name: "onChange", expression: "()=>undefined" },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { LocationPicker } from "@orrb/pulse";',
      setup: "",
      code: '<LocationPicker\n  open\n  onClose={() => undefined}\n  title="Example sheet"\n  query="Adyar"\n  results={[{id:"1",label:"Adyar",address:"Chennai"}]}\n  onChange={() => undefined}\n  onSelect={() => undefined}\n/>',
    },
  },
};
