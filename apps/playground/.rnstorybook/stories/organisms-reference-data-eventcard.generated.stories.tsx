import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/EventCard",
  id: "organisms-reference-data-eventcard",
  component: getFixture("EventCard").component,
  args: { ...{}, ...getFixture("EventCard").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    description: {
      control: "text",
      description: "Supporting text below the label.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    date: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    status: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    avatars: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          'import("packages/pulse/src/components/display").AvatarPerson[] | undefined',
        required: false,
      },
      table: {
        type: {
          summary:
            'import("packages/pulse/src/components/display").AvatarPerson[] | undefined',
        },
      },
    },
    onClick: {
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
    pulseDocId: "organisms-reference-data-eventcard",
    docs: {
      description: {
        component: "Event Card using the supplied title, description, status.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="EventCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "EventCard",
      fields: [
        { name: "title", expression: '"Office carpool meetup"' },
        { name: "description", expression: '"Meet your fellow commuters"' },
        { name: "date", expression: '"Tomorrow · 8:15 AM"' },
        { name: "status", expression: '"Scheduled"' },
        {
          name: "avatars",
          expression: '[{name:"Ananya Rao"},{name:"Arjun R."}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { EventCard } from "@orrb/pulse";',
      setup: "",
      code: '<EventCard\n  title="Office carpool meetup"\n  description="Meet your fellow commuters"\n  date="Tomorrow · 8:15 AM"\n  status="Scheduled"\n  avatars={[{name:"Ananya Rao"},{name:"Arjun R."}]}\n/>',
    },
  },
};
