import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Cards/AvatarSplitGroup",
  id: "organisms-reference-patterns-avatarsplitgroup",
  component: getFixture("AvatarSplitGroup").component,
  args: { ...{}, ...getFixture("AvatarSplitGroup").props },
  argTypes: {
    size: {
      control: "number",
      description: "Component size preset.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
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
      table: { type: { summary: "number | undefined" } },
    },
    overlap: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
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
    pulseDocId: "organisms-reference-patterns-avatarsplitgroup",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AvatarSplitGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarSplitGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Arjun R."}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AvatarSplitGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarSplitGroup people={[{name:"Ananya Rao"},{name:"Arjun R."}]} />',
    },
  },
};
export const Example1: Story = {
  name: "Size 32",
  args: { size: 32 },
  render: (args) => <InteractiveExample name="AvatarSplitGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarSplitGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Arjun R."}]',
        },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { AvatarSplitGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarSplitGroup people={[{name:"Ananya Rao"},{name:"Arjun R."}]} size={32} />',
    },
  },
};
export const Example2: Story = {
  name: "Size 44",
  args: { size: 44 },
  render: (args) => <InteractiveExample name="AvatarSplitGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarSplitGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Arjun R."}]',
        },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { AvatarSplitGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarSplitGroup people={[{name:"Ananya Rao"},{name:"Arjun R."}]} size={44} />',
    },
  },
};
export const Example3: Story = {
  name: "Size 56",
  args: { size: 56 },
  render: (args) => <InteractiveExample name="AvatarSplitGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AvatarSplitGroup",
      fields: [
        {
          name: "people",
          expression: '[{name:"Ananya Rao"},{name:"Arjun R."}]',
        },
      ],
      explicit: ["size"],
      defaults: {},
      imports: 'import { AvatarSplitGroup } from "@orrb/pulse";',
      setup: "",
      code: '<AvatarSplitGroup people={[{name:"Ananya Rao"},{name:"Arjun R."}]} size={56} />',
    },
  },
};
