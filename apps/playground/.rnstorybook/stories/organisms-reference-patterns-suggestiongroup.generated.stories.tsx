import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/SuggestionGroup",
  id: "organisms-reference-patterns-suggestiongroup",
  component: getFixture("SuggestionGroup").component,
  args: { ...{}, ...getFixture("SuggestionGroup").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "MenuOption[]", required: true },
      table: { type: { summary: "MenuOption[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((option: MenuOption) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((option: MenuOption) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-patterns-suggestiongroup",
    docs: {
      description: {
        component: "Suggestion Group using the supplied title, options.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SuggestionGroup" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SuggestionGroup",
      fields: [
        { name: "title", expression: '"Pickup suggestions"' },
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SuggestionGroup } from "@orrb/pulse";',
      setup: "",
      code: '<SuggestionGroup\n  title="Pickup suggestions"\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
