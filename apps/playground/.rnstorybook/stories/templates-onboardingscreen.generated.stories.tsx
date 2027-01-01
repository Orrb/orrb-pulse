import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/OnboardingScreen",
  id: "templates-onboardingscreen",
  component: getFixture("OnboardingScreen").component,
  args: { ...{}, ...getFixture("OnboardingScreen").props },
  argTypes: {
    pages: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "{ title: string; description: string; visual?: React.ReactNode; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ title: string; description: string; visual?: React.ReactNode; }[]",
        },
      },
    },
    index: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    onNext: {
      control: false,
      description: "",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    onBack: {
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
    pulseDocId: "templates-onboardingscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="OnboardingScreen" args={args} />,
  parameters: {
    pulseUsage: {
      name: "OnboardingScreen",
      fields: [
        {
          name: "pages",
          expression:
            '[{"title":"Your upcoming commute","description":"Pickup near the main entrance"}]',
        },
        { name: "index", expression: "0" },
        { name: "onNext", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { OnboardingScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<OnboardingScreen\n  pages={[{"title":"Your upcoming commute","description":"Pickup near the main entrance"}]}\n  index={0}\n  onNext={() => undefined}\n/>',
    },
  },
};
