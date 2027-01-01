import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Templates/AppearanceSettingsScreen",
  id: "templates-appearancesettingsscreen",
  component: getFixture("AppearanceSettingsScreen").component,
  args: { ...{}, ...getFixture("AppearanceSettingsScreen").props },
  argTypes: {
    mode: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onMode: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    onStyle: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: string) => void", required: true },
      table: { category: "Events", type: { summary: "(v: string) => void" } },
    },
    reduceMotion: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onReduceMotion: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: boolean) => void", required: true },
      table: { category: "Events", type: { summary: "(v: boolean) => void" } },
    },
    reduceTransparency: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onReduceTransparency: {
      control: false,
      description: "",
      type: { name: "other", value: "(v: boolean) => void", required: true },
      table: { category: "Events", type: { summary: "(v: boolean) => void" } },
    },
    style: {
      control: "text",
      description: "Additional native styles.",
      type: { name: "string", required: true },
      table: { category: "Advanced", type: { summary: "string" } },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "templates-appearancesettingsscreen",
    docs: { description: { component: "" } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="AppearanceSettingsScreen" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "AppearanceSettingsScreen",
      fields: [
        { name: "mode", expression: '"Example mode"' },
        { name: "onMode", expression: "() => undefined" },
        { name: "style", expression: '"Example style"' },
        { name: "onStyle", expression: "() => undefined" },
        { name: "reduceMotion", expression: "false" },
        { name: "onReduceMotion", expression: "() => undefined" },
        { name: "reduceTransparency", expression: "false" },
        { name: "onReduceTransparency", expression: "() => undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AppearanceSettingsScreen } from "@orrb/pulse-rides";',
      setup: "",
      code: '<AppearanceSettingsScreen\n  mode="Example mode"\n  onMode={() => undefined}\n  style="Example style"\n  onStyle={() => undefined}\n  reduceMotion={false}\n  onReduceMotion={() => undefined}\n  reduceTransparency={false}\n  onReduceTransparency={() => undefined}\n/>',
    },
  },
};
