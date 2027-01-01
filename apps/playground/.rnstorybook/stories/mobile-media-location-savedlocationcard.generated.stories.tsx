import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/SavedLocationCard",
  id: "mobile-media-location-savedlocationcard",
  component: getFixture("SavedLocationCard").component,
  args: { ...{}, ...getFixture("SavedLocationCard").props },
  argTypes: {
    place: {
      control: false,
      description: "",
      type: { name: "other", value: "LocationPlace", required: true },
      table: { type: { summary: "LocationPlace" } },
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-savedlocationcard",
    docs: {
      description: {
        component:
          "Compatibility name for AddressCard. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SavedLocationCard" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SavedLocationCard",
      fields: [
        {
          name: "place",
          expression:
            '{"id":"example-1","label":"Book ride","address":"Chennai, India"}',
        },
        { name: "onPress", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { SavedLocationCard } from "@orrb/pulse";',
      setup: "",
      code: '<SavedLocationCard\n  place={{"id":"example-1","label":"Book ride","address":"Chennai, India"}}\n  onPress={() => undefined}\n/>',
    },
  },
};
