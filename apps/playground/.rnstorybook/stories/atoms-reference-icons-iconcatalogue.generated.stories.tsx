import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Icons/Icon Gallery",
  id: "atoms-reference-icons-iconcatalogue",
  component: getFixture("IconCatalogue").component,
  args: {
    ...{ initialQuery: "", pageSize: 48, size: 24, strokeWidth: 1.75 },
    ...getFixture("IconCatalogue").props,
  },
  argTypes: {
    size: {
      control: { type: "range", min: 12, max: 64, step: 1 },
      description: "Preview size in points.",
      type: { name: "other", value: "number | undefined", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "24" },
      },
    },
    initialQuery: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '""' },
      },
    },
    initialCategory: {
      control: "select",
      options: [
        "Navigation",
        "Actions",
        "Transportation",
        "Communication",
        "Location",
        "People",
        "Status",
        "Safety",
        "Finance",
        "Time",
        "Devices",
        "Media",
        "Files",
        "Charts & data",
        "Text & layout",
        "Workflow",
        "Shapes & objects",
      ],
      description: "",
      type: {
        name: "enum",
        value: [
          "Navigation",
          "Actions",
          "Transportation",
          "Communication",
          "Location",
          "People",
          "Status",
          "Safety",
          "Finance",
          "Time",
          "Devices",
          "Media",
          "Files",
          "Charts & data",
          "Text & layout",
          "Workflow",
          "Shapes & objects",
        ],
        required: false,
      },
      table: {
        type: {
          summary:
            '"Navigation" | "Actions" | "Transportation" | "Communication" | "Location" | "People" | "Status" | "Safety" | "Finance" | "Time" | "Devices" | "Media" | "Files" | "Charts & data" | "Text & layout" | "Workflow" | "Shapes & objects" | undefined',
        },
      },
    },
    pageSize: {
      control: "number",
      description: "Icons mounted at once, from 1 to 96.",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "48" },
      },
    },
    strokeWidth: {
      control: { type: "range", min: 0.5, max: 4, step: 0.25 },
      description: "",
      type: { name: "other", value: "number | undefined", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1.75" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-reference-icons-iconcatalogue",
    docs: {
      description: {
        component:
          "Search every Pulse icon by name, keyword or category, then copy its import and usage.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="IconCatalogue" args={args} />,
  parameters: {
    pulseUsage: {
      name: "IconCatalogue",
      fields: [],
      explicit: [],
      defaults: {
        initialQuery: '""',
        pageSize: "48",
        size: "24",
        strokeWidth: "1.75",
      },
      imports: 'import { IconCatalogue } from "@orrb/pulse";',
      setup: "",
      code: "<IconCatalogue />",
    },
  },
};
