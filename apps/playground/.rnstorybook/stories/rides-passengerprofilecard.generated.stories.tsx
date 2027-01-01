import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/People & vehicles/PassengerProfileCard",
  id: "rides-passengerprofilecard",
  component: getFixture("PassengerProfileCard").component,
  args: { ...{}, ...getFixture("PassengerProfileCard").props },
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
    seatsBooked: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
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
    pulseDocId: "rides-passengerprofilecard",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="PassengerProfileCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerProfileCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "rating", expression: "4.8" },
        { name: "verified", expression: "true" },
        { name: "detail", expression: '"ORRB member"' },
        { name: "onView", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PassengerProfileCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerProfileCard\n  name="Ananya Rao"\n  rating={4.8}\n  verified\n  detail="ORRB member"\n  onView={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => (
    <InteractiveExample name="PassengerProfileCard" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "PassengerProfileCard",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "rating", expression: "4.8" },
        { name: "verified", expression: "true" },
        { name: "detail", expression: '"ORRB member"' },
        { name: "onView", expression: "()=>undefined" },
      ],
      explicit: ["verified"],
      defaults: {},
      imports: 'import { PassengerProfileCard } from "@orrb/pulse-rides";',
      setup: "",
      code: '<PassengerProfileCard\n  name="Ananya Rao"\n  rating={4.8}\n  verified\n  detail="ORRB member"\n  onView={() => undefined}\n/>',
    },
  },
};
