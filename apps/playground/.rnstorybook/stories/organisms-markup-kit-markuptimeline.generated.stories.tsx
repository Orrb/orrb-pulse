import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Annotation/MarkupTimeline",
  id: "organisms-markup-kit-markuptimeline",
  component: getFixture("MarkupTimeline").component,
  args: { ...{}, ...getFixture("MarkupTimeline").props },
  argTypes: {
    events: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "MarkupEvent[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "MarkupEvent[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-markup-kit-markuptimeline",
    docs: {
      description: {
        component:
          "Displays application-provided annotation history; does not persist audit events.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="MarkupTimeline" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MarkupTimeline",
      fields: [
        {
          name: "events",
          expression:
            '[{id:"1",label:"Added inspection marker",timestamp:"Today · 10:24 AM"},{id:"2",label:"Updated note",timestamp:"Today · 10:26 AM"}]',
        },
      ],
      explicit: [],
      defaults: { events: "[]" },
      imports: 'import { MarkupTimeline } from "@orrb/pulse";',
      setup: "",
      code: '<MarkupTimeline\n  events={[{id:"1",label:"Added inspection marker",timestamp:"Today · 10:24 AM"},{id:"2",label:"Updated note",timestamp:"Today · 10:26 AM"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "No history",
  args: { events: [] },
  render: (args) => <InteractiveExample name="MarkupTimeline" args={args} />,
  parameters: {
    pulseUsage: {
      name: "MarkupTimeline",
      fields: [
        {
          name: "events",
          expression:
            '[{id:"1",label:"Added inspection marker",timestamp:"Today · 10:24 AM"},{id:"2",label:"Updated note",timestamp:"Today · 10:26 AM"}]',
        },
      ],
      explicit: ["events"],
      defaults: { events: "[]" },
      imports: 'import { MarkupTimeline } from "@orrb/pulse";',
      setup: "",
      code: "<MarkupTimeline events={[]} />",
    },
  },
};
