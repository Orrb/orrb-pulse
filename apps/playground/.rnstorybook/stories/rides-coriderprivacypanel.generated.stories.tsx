import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Domain components/Safety & verification/CoRiderPrivacyPanel",
  id: "rides-coriderprivacypanel",
  component: getFixture("CoRiderPrivacyPanel").component,
  args: { ...{ optedIn: false }, ...getFixture("CoRiderPrivacyPanel").props },
  argTypes: {
    seats: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    bookedSeats: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    comfortNote: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    optedIn: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "rides-coriderprivacypanel",
    docs: {
      description: {
        component:
          "Availability and consent-aware travel preference disclosure.",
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
    <InteractiveExample name="CoRiderPrivacyPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CoRiderPrivacyPanel",
      fields: [
        { name: "seats", expression: "2" },
        { name: "bookedSeats", expression: "1" },
        { name: "comfortNote", expression: '"Quiet commute preferred."' },
        { name: "optedIn", expression: "true" },
      ],
      explicit: [],
      defaults: { optedIn: "false" },
      imports: 'import { CoRiderPrivacyPanel } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CoRiderPrivacyPanel\n  seats={2}\n  bookedSeats={1}\n  comfortNote="Quiet commute preferred."\n  optedIn\n/>',
    },
  },
};
export const Example1: Story = {
  name: "No consent",
  args: { optedIn: false },
  render: (args) => (
    <InteractiveExample name="CoRiderPrivacyPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CoRiderPrivacyPanel",
      fields: [
        { name: "seats", expression: "2" },
        { name: "bookedSeats", expression: "1" },
        { name: "comfortNote", expression: '"Quiet commute preferred."' },
        { name: "optedIn", expression: "true" },
      ],
      explicit: ["optedIn"],
      defaults: { optedIn: "false" },
      imports: 'import { CoRiderPrivacyPanel } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CoRiderPrivacyPanel\n  seats={2}\n  bookedSeats={1}\n  comfortNote="Quiet commute preferred."\n  optedIn={false}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "No availability",
  args: { seats: 0 },
  render: (args) => (
    <InteractiveExample name="CoRiderPrivacyPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CoRiderPrivacyPanel",
      fields: [
        { name: "seats", expression: "2" },
        { name: "bookedSeats", expression: "1" },
        { name: "comfortNote", expression: '"Quiet commute preferred."' },
        { name: "optedIn", expression: "true" },
      ],
      explicit: ["seats"],
      defaults: { optedIn: "false" },
      imports: 'import { CoRiderPrivacyPanel } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CoRiderPrivacyPanel\n  seats={0}\n  bookedSeats={1}\n  comfortNote="Quiet commute preferred."\n  optedIn\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Hindi",
  args: { locale: "hi-IN" },
  render: (args) => (
    <InteractiveExample name="CoRiderPrivacyPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "CoRiderPrivacyPanel",
      fields: [
        { name: "seats", expression: "2" },
        { name: "bookedSeats", expression: "1" },
        { name: "comfortNote", expression: '"Quiet commute preferred."' },
        { name: "optedIn", expression: "true" },
      ],
      explicit: ["locale"],
      defaults: { optedIn: "false" },
      imports: 'import { CoRiderPrivacyPanel } from "@orrb/pulse-rides";',
      setup: "",
      code: '<CoRiderPrivacyPanel\n  seats={2}\n  bookedSeats={1}\n  comfortNote="Quiet commute preferred."\n  optedIn\n  locale="hi-IN"\n/>',
    },
  },
};
