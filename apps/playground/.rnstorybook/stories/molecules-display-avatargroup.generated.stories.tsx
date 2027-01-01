import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/AvatarGroup",
  id: "molecules-display-avatargroup",
  component: getFixture("AvatarGroup").component,
  args: {
    ...{ max: 4, size: 36, overlap: 10, layout: "overlap" },
    ...getFixture("AvatarGroup").props,
  },
  argTypes: {
    size: {
      control: "number",
      description: "Component size preset.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "36" },
      },
    },
    people: {
      control: false,
      description: "",
      type: { name: "other", value: "AvatarPerson[]", required: true },
      table: { type: { summary: "AvatarPerson[]" } },
    },
    max: {
      control: "number",
      description: "Largest allowed value.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "4" },
      },
    },
    overlap: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "10" },
      },
    },
    layout: {
      control: "select",
      options: ["overlap", "spaced", "stacked"],
      description: "",
      type: {
        name: "enum",
        value: ["overlap", "spaced", "stacked"],
        required: false,
      },
      table: {
        type: { summary: '"overlap" | "spaced" | "stacked" | undefined' },
        defaultValue: { summary: '"overlap"' },
      },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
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
    onMemberPress: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((person: AvatarPerson) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((person: AvatarPerson) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-avatargroup",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AvatarGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Ravi Kumar"}]',
        },
      ],
      explicit: [],
      defaults: { max: "4", size: "36", overlap: "10", layout: '"overlap"' },
      imports: 'import { AvatarGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarGroup people={[{name:"Ananya Rao"},{name:"Ravi Kumar"}]} />',
    },
  },
};
export const Example1: Story = {
  name: "Size 32",
  args: { size: 32 },
  render: (args) => <InteractiveExample name="AvatarGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Ravi Kumar"}]',
        },
      ],
      explicit: ["size"],
      defaults: { max: "4", size: "36", overlap: "10", layout: '"overlap"' },
      imports: 'import { AvatarGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarGroup people={[{name:"Ananya Rao"},{name:"Ravi Kumar"}]} size={32} />',
    },
  },
};
export const Example2: Story = {
  name: "Size 44",
  args: { size: 44 },
  render: (args) => <InteractiveExample name="AvatarGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Ravi Kumar"}]',
        },
      ],
      explicit: ["size"],
      defaults: { max: "4", size: "36", overlap: "10", layout: '"overlap"' },
      imports: 'import { AvatarGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarGroup people={[{name:"Ananya Rao"},{name:"Ravi Kumar"}]} size={44} />',
    },
  },
};
export const Example3: Story = {
  name: "Size 56",
  args: { size: 56 },
  render: (args) => <InteractiveExample name="AvatarGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Ravi Kumar"}]',
        },
      ],
      explicit: ["size"],
      defaults: { max: "4", size: "36", overlap: "10", layout: '"overlap"' },
      imports: 'import { AvatarGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarGroup people={[{name:"Ananya Rao"},{name:"Ravi Kumar"}]} size={56} />',
    },
  },
};
