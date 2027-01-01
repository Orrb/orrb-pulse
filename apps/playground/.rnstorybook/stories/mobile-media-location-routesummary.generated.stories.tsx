import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Location/RouteSummary",
  id: "mobile-media-location-routesummary",
  component: getFixture("RouteSummary").component,
  args: {
    ...{ variant: "detailed", embedded: false, showMetrics: true },
    ...getFixture("RouteSummary").props,
  },
  argTypes: {
    variant: {
      control: "radio",
      options: ["compact", "detailed"],
      description: "Visual or functional variant.",
      type: { name: "enum", value: ["compact", "detailed"], required: false },
      table: {
        type: { summary: '"compact" | "detailed" | undefined' },
        defaultValue: { summary: '"detailed"' },
      },
    },
    origin: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    destination: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    km: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    minutes: {
      control: "number",
      description: "",
      type: { name: "number", required: true },
      table: { type: { summary: "number" } },
    },
    originNote: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    destinationNote: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    walkingMeters: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    walkingMinutes: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    locale: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    embedded: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    showMetrics: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    testID: {
      control: "text",
      description: "Identifier for automated tests.",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-media-location-routesummary",
    docs: {
      description: {
        component:
          "Mobile vertical pickup/drop-off route timeline with tabular distance and ETA.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: [],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="Cyber Towers · Gate 2"\n  destination="Gachibowli · Main gate"\n  km={8.4}\n  minutes={35}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Variant: Compact",
  args: { variant: "compact" },
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: ["variant"],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="Cyber Towers · Gate 2"\n  destination="Gachibowli · Main gate"\n  km={8.4}\n  minutes={35}\n  variant="compact"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Detailed",
  args: { variant: "detailed" },
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: ["variant"],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="Cyber Towers · Gate 2"\n  destination="Gachibowli · Main gate"\n  km={8.4}\n  minutes={35}\n  variant="detailed"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "With pickup notes",
  args: {
    originNote: "Wait near security booth",
    walkingMeters: 400,
    walkingMinutes: 4,
    destinationNote: "Main entrance",
  },
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: [
        "originNote",
        "walkingMeters",
        "walkingMinutes",
        "destinationNote",
      ],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="Cyber Towers · Gate 2"\n  destination="Gachibowli · Main gate"\n  km={8.4}\n  minutes={35}\n  originNote="Wait near security booth"\n  walkingMeters={400}\n  walkingMinutes={4}\n  destinationNote="Main entrance"\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Distance unavailable",
  args: { km: -1, minutes: -1 },
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: ["km", "minutes"],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="Cyber Towers · Gate 2"\n  destination="Gachibowli · Main gate"\n  km={-1}\n  minutes={-1}\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Long locations",
  args: {
    origin:
      "Cyber Towers main security entrance next to the west pedestrian walkway",
    destination:
      "Gachibowli technology park main entrance near the visitor gate",
  },
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: ["origin", "destination"],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="Cyber Towers main security entrance next to the west pedestrian walkway"\n  destination="Gachibowli technology park main entrance near the visitor gate"\n  km={8.4}\n  minutes={35}\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Hindi",
  args: {
    origin: "साइबर टावर्स गेट 2",
    destination: "गच्चीबौली मुख्य द्वार",
    locale: "hi-IN",
    walkingMeters: 400,
  },
  render: (args) => <InteractiveExample name="RouteSummary" args={args} />,
  parameters: {
    pulseUsage: {
      name: "RouteSummary",
      fields: [
        { name: "origin", expression: '"Cyber Towers · Gate 2"' },
        { name: "destination", expression: '"Gachibowli · Main gate"' },
        { name: "km", expression: "8.4" },
        { name: "minutes", expression: "35" },
      ],
      explicit: ["origin", "destination", "locale", "walkingMeters"],
      defaults: {
        variant: '"detailed"',
        embedded: "false",
        showMetrics: "true",
      },
      imports: 'import { RouteSummary } from "@orrb/pulse";',
      setup: "",
      code: '<RouteSummary\n  origin="साइबर टावर्स गेट 2"\n  destination="गच्चीबौली मुख्य द्वार"\n  km={8.4}\n  minutes={35}\n  locale="hi-IN"\n  walkingMeters={400}\n/>',
    },
  },
};
