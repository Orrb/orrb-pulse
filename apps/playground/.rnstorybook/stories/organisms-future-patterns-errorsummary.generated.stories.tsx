import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Reusable patterns/ErrorSummary",
  id: "organisms-future-patterns-errorsummary",
  component: getFixture("ErrorSummary").component,
  args: { ...{}, ...getFixture("ErrorSummary").props },
  argTypes: {
    errors: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; message: string; }[]",
        required: true,
      },
      table: { type: { summary: "{ id: string; message: string; }[]" } },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-future-patterns-errorsummary",
    docs: {
      description: {
        component:
          "Displays grouped validation errors with optional navigation callbacks.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ErrorSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ErrorSummary",
      fields: [
        {
          name: "errors",
          expression:
            '[{id:"1",message:"Pickup address is required"},{id:"2",message:"Choose a departure time"}]',
        },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { ErrorSummary } from "@orrb/pulse";',
      setup: "",
      code: '<ErrorSummary\n  errors={[{id:"1",message:"Pickup address is required"},{id:"2",message:"Choose a departure time"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
