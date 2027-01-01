import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/AudioModal",
  id: "organisms-capture-kit-audiomodal",
  component: getFixture("AudioModal").component,
  args: { ...{}, ...getFixture("AudioModal").props },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    open: {
      control: "boolean",
      description: "Current open state.",
      type: { name: "boolean", required: true },
      table: { type: { summary: "boolean" } },
    },
    onClose: {
      control: false,
      description: "Called when the component requests dismissal.",
      type: { name: "other", value: "() => void", required: true },
      table: { category: "Events", type: { summary: "() => void" } },
    },
    playing: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    duration: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    position: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    onPlay: {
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
    onPause: {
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
    onSeek: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((seconds: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((seconds: number) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-capture-kit-audiomodal",
    docs: {
      description: {
        component:
          "Hosts the audio transport controls in a focused preview dialog.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AudioModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { AudioModal } from "@orrb/pulse";',
      setup: "",
      code: '<AudioModal\n  open\n  onClose={() => undefined}\n  title="Voice note"\n  duration={84}\n  position={24}\n  playing={false}\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Open on",
  args: { open: true },
  render: (args) => <InteractiveExample name="AudioModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: ["open"],
      defaults: {},
      imports: 'import { AudioModal } from "@orrb/pulse";',
      setup: "",
      code: '<AudioModal\n  open\n  onClose={() => undefined}\n  title="Voice note"\n  duration={84}\n  position={24}\n  playing={false}\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Playing",
  args: { playing: true },
  render: (args) => <InteractiveExample name="AudioModal" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioModal",
      fields: [
        { name: "open", expression: "true" },
        { name: "onClose", expression: "()=>undefined" },
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: ["playing"],
      defaults: {},
      imports: 'import { AudioModal } from "@orrb/pulse";',
      setup: "",
      code: '<AudioModal\n  open\n  onClose={() => undefined}\n  title="Voice note"\n  duration={84}\n  position={24}\n  playing\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
