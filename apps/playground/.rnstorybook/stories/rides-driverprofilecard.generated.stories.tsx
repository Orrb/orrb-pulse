import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/DriverProfileCard",
  id: "rides-driverprofilecard",
  component: getFixture("DriverProfileCard").component,
  args: { ...{}, ...getFixture("DriverProfileCard").props },
  argTypes: {
    name: {
      control: "text",
      description: "Name to display.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    rating: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    verified: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    detail: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onView: {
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
    pulseDocId: "rides-driverprofilecard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="DriverProfileCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DriverProfileCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "rating", expression: "4.5" },
        { name: "verified", expression: "false" },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "onView", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { DriverProfileCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<DriverProfileCard\n  name="Ananya Rao"\n  rating={4.5}\n  verified={false}\n  detail="Adyar · 8:15 AM"\n  onView={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => <InteractiveExample name="DriverProfileCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "DriverProfileCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "rating", expression: "4.5" },
        { name: "verified", expression: "false" },
        { name: "detail", expression: '"Adyar · 8:15 AM"' },
        { name: "onView", expression: "() => undefined" },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { DriverProfileCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<DriverProfileCard\n  name="Ananya Rao"\n  rating={4.5}\n  verified\n  detail="Adyar · 8:15 AM"\n  onView={() => undefined}\n/>',
    },
  },
};
