import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/RatingDisplay",
  id: "molecules-display-ratingdisplay",
  component: getFixture("RatingDisplay").component,
  args: {
    ...{ max: 5, precision: 1, showMax: true },
    ...getFixture("RatingDisplay").props,
  },
  argTypes: {
    value: {
      control: "number",
      description: "Current value supplied to the component.",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "5" },
      },
    },
    count: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    precision: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    showMax: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-ratingdisplay",
    docs: {
      description: {
        component:
          "Static tabular rating and optional ride count using a vector star.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RatingDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingDisplay",
      fields: [
        { name: "value", expression: "4.8" },
        { name: "count", expression: "126" },
      ],
      explicit: [],
      defaults: { max: "5", precision: "1", showMax: "true" },
      imports: 'import { RatingDisplay } from "@orrb/pulse";',
      setup: "",
      code: "<RatingDisplay value={4.8} count={126} />",
    },
  },
};
export const Example1: Story = {
  name: "No maximum",
  args: { showMax: false },
  render: (args) => <InteractiveExample name="RatingDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingDisplay",
      fields: [
        { name: "value", expression: "4.8" },
        { name: "count", expression: "126" },
      ],
      explicit: ["showMax"],
      defaults: { max: "5", precision: "1", showMax: "true" },
      imports: 'import { RatingDisplay } from "@orrb/pulse";',
      setup: "",
      code: "<RatingDisplay value={4.8} count={126} showMax={false} />",
    },
  },
};
export const Example2: Story = {
  name: "Two decimals",
  args: { precision: 2 },
  render: (args) => <InteractiveExample name="RatingDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingDisplay",
      fields: [
        { name: "value", expression: "4.8" },
        { name: "count", expression: "126" },
      ],
      explicit: ["precision"],
      defaults: { max: "5", precision: "1", showMax: "true" },
      imports: 'import { RatingDisplay } from "@orrb/pulse";',
      setup: "",
      code: "<RatingDisplay value={4.8} count={126} precision={2} />",
    },
  },
};
export const Example3: Story = {
  name: "Large count",
  args: { count: 12600 },
  render: (args) => <InteractiveExample name="RatingDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingDisplay",
      fields: [
        { name: "value", expression: "4.8" },
        { name: "count", expression: "126" },
      ],
      explicit: ["count"],
      defaults: { max: "5", precision: "1", showMax: "true" },
      imports: 'import { RatingDisplay } from "@orrb/pulse";',
      setup: "",
      code: "<RatingDisplay value={4.8} count={12600} />",
    },
  },
};
export const Example4: Story = {
  name: "Unavailable",
  args: { value: -1 },
  render: (args) => <InteractiveExample name="RatingDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingDisplay",
      fields: [
        { name: "value", expression: "4.8" },
        { name: "count", expression: "126" },
      ],
      explicit: ["value"],
      defaults: { max: "5", precision: "1", showMax: "true" },
      imports: 'import { RatingDisplay } from "@orrb/pulse";',
      setup: "",
      code: "<RatingDisplay value={-1} count={126} />",
    },
  },
};
export const Example5: Story = {
  name: "Hindi locale",
  args: { locale: "hi-IN" },
  render: (args) => <InteractiveExample name="RatingDisplay" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RatingDisplay",
      fields: [
        { name: "value", expression: "4.8" },
        { name: "count", expression: "126" },
      ],
      explicit: ["locale"],
      defaults: { max: "5", precision: "1", showMax: "true" },
      imports: 'import { RatingDisplay } from "@orrb/pulse";',
      setup: "",
      code: '<RatingDisplay value={4.8} count={126} locale="hi-IN" />',
    },
  },
};
