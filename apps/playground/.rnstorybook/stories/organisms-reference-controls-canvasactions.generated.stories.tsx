import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Actions/CanvasActions",
  id: "organisms-reference-controls-canvasactions",
  component: getFixture("CanvasActions").component,
  args: { ...{}, ...getFixture("CanvasActions").props },
  argTypes: {
    zoom: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    onZoomChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((value: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: number) => void) | undefined" },
      },
    },
    onSearch: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((query: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((query: string) => void) | undefined" },
      },
    },
    onFullscreen: {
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
    pulseDocId: "organisms-reference-controls-canvasactions",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="CanvasActions" args={args} />,
  parameters: {
    pulseUsage: {
      name: "CanvasActions",
      fields: [
        { name: "onSearch", expression: "()=>undefined" },
        { name: "onFullscreen", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { CanvasActions } from "@orrb/pulse";',
      setup: "",
      code: "<CanvasActions onSearch={() => undefined} onFullscreen={() => undefined} />",
    },
  },
};
