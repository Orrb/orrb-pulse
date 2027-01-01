import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/HeaderActionsPanel",
  id: "organisms-reference-patterns-headeractionspanel",
  component: getFixture("HeaderActionsPanel").component,
  args: { ...{}, ...getFixture("HeaderActionsPanel").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    actions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ label: string; onPress: () => void; }[] | undefined",
        required: false,
      },
      table: {
        type: {
          summary: "{ label: string; onPress: () => void; }[] | undefined",
        },
        defaultValue: { summary: "[]" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-headeractionspanel",
    docs: {
      description: {
        component: "Header Actions Panel using the supplied title.",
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
    <InteractiveExample name="HeaderActionsPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "HeaderActionsPanel",
      fields: [
        { name: "title", expression: '"Upcoming rides"' },
        {
          name: "actions",
          expression: '[{label:"Add",onPress:()=>undefined}]',
        },
      ],
      explicit: [],
      defaults: { actions: "[]" },
      imports: 'import { HeaderActionsPanel } from "@orrb/pulse";',
      setup: "",
      code: '<HeaderActionsPanel title="Upcoming rides" actions={[{label:"Add",onPress:()=>undefined}]} />',
    },
  },
};
