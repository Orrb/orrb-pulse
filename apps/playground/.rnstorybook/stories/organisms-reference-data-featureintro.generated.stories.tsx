import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/FeatureIntro",
  id: "organisms-reference-data-featureintro",
  component: getFixture("FeatureIntro").component,
  args: { ...{ startAt: 0 }, ...getFixture("FeatureIntro").props },
  argTypes: {
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    steps: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ title: string; description: string; content?: React.ReactNode; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ title: string; description: string; content?: React.ReactNode; }[]",
        },
      },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    startAt: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
    },
    onComplete: {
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
    pulseDocId: "organisms-reference-data-featureintro",
    docs: {
      description: { component: "Feature Intro using the supplied steps." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="FeatureIntro" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FeatureIntro",
      fields: [
        { name: "open", expression: "true" },
        {
          name: "steps",
          expression:
            '[{title:"Find a ride",description:"Search your usual commute."},{title:"Book a seat",description:"Review the fare before booking."}]',
        },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { startAt: "0" },
      imports: 'import { FeatureIntro } from "@orrb/pulse";',
      setup: "",
      code: '<FeatureIntro\n  open\n  steps={[{title:"Find a ride",description:"Search your usual commute."},{title:"Book a seat",description:"Review the fare before booking."}]}\n  onClose={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="FeatureIntro" args={args} />,
  parameters: {
    pulseUsage: {
      name: "FeatureIntro",
      fields: [
        { name: "open", expression: "true" },
        {
          name: "steps",
          expression:
            '[{title:"Find a ride",description:"Search your usual commute."},{title:"Book a seat",description:"Review the fare before booking."}]',
        },
        { name: "onClose", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: { startAt: "0" },
      imports: 'import { FeatureIntro } from "@orrb/pulse";',
      setup: "",
      code: '<FeatureIntro\n  open\n  steps={[{title:"Find a ride",description:"Search your usual commute."},{title:"Book a seat",description:"Review the fare before booking."}]}\n  onClose={() => undefined}\n/>',
    },
  },
};
