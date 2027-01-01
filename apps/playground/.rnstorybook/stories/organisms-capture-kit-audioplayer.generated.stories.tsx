import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Capture/AudioPlayer",
  id: "organisms-capture-kit-audioplayer",
  component: getFixture("AudioPlayer").component,
  args: {
    ...{ title: "Audio recording", duration: 0, position: 0 },
    ...getFixture("AudioPlayer").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Audio recording"' },
      },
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
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
    },
    position: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0" },
      },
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
    pulseDocId: "organisms-capture-kit-audioplayer",
    docs: {
      description: {
        component:
          "Displays playback position and provides play, pause and seek controls for a caller-provided audio engine.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AudioPlayer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioPlayer",
      fields: [
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { title: '"Audio recording"', duration: "0", position: "0" },
      imports: 'import { AudioPlayer } from "@orrb/pulse";',
      setup: "",
      code: '<AudioPlayer\n  title="Voice note"\n  duration={84}\n  position={24}\n  playing={false}\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Playing",
  args: { playing: true },
  render: (args) => <InteractiveExample name="AudioPlayer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioPlayer",
      fields: [
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: ["playing"],
      defaults: { title: '"Audio recording"', duration: "0", position: "0" },
      imports: 'import { AudioPlayer } from "@orrb/pulse";',
      setup: "",
      code: '<AudioPlayer\n  title="Voice note"\n  duration={84}\n  position={24}\n  playing\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Finished",
  args: { position: 84 },
  render: (args) => <InteractiveExample name="AudioPlayer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioPlayer",
      fields: [
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: ["position"],
      defaults: { title: '"Audio recording"', duration: "0", position: "0" },
      imports: 'import { AudioPlayer } from "@orrb/pulse";',
      setup: "",
      code: '<AudioPlayer\n  title="Voice note"\n  duration={84}\n  position={84}\n  playing={false}\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
export const Example3: Story = {
  name: "No duration",
  args: { duration: 0, position: 0 },
  render: (args) => <InteractiveExample name="AudioPlayer" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AudioPlayer",
      fields: [
        { name: "title", expression: '"Voice note"' },
        { name: "duration", expression: "84" },
        { name: "position", expression: "24" },
        { name: "playing", expression: "false" },
        { name: "onPlay", expression: "()=>undefined" },
        { name: "onPause", expression: "()=>undefined" },
        { name: "onSeek", expression: "()=>undefined" },
      ],
      explicit: ["duration", "position"],
      defaults: { title: '"Audio recording"', duration: "0", position: "0" },
      imports: 'import { AudioPlayer } from "@orrb/pulse";',
      setup: "",
      code: '<AudioPlayer\n  title="Voice note"\n  duration={0}\n  position={0}\n  playing={false}\n  onPlay={() => undefined}\n  onPause={() => undefined}\n  onSeek={() => undefined}\n/>',
    },
  },
};
