import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/SplitButton",
  id: "mobile-overlays-splitbutton",
  component: getFixture("SplitButton").component,
  args: { ...{}, ...getFixture("SplitButton").props },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onPress: {
      control: false,
      description: "Called when the user activates the component.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    actions: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ label: string; onPress: () => void; destructive?: boolean; disabled?: boolean; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ label: string; onPress: () => void; destructive?: boolean; disabled?: boolean; }[]",
        },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-overlays-splitbutton",
    docs: {
      description: { component: "Split Button using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SplitButton" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SplitButton",
      fields: [
        { name: "label", expression: '"Book ride"' },
        { name: "onPress", expression: "() => undefined" },
        {
          name: "actions",
          expression: '[{"label":"Book ride","onPress":() => undefined}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SplitButton } from "@orrb/pulse";',
      setup: "",
      code: '<SplitButton\n  label="Book ride"\n  onPress={() => undefined}\n  actions={[{"label":"Book ride","onPress":() => undefined}]}\n/>',
    },
  },
};
