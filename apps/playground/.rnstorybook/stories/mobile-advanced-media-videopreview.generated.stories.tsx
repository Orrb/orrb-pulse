import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/VideoPreview",
  id: "mobile-advanced-media-videopreview",
  component: getFixture("VideoPreview").component,
  args: {
    ...{
      title: "Video preview",
      height: 220,
      autoPlay: false,
      loop: false,
      muted: false,
      nativeControls: true,
      contentFit: "contain",
    },
    ...getFixture("VideoPreview").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Video preview"' },
      },
    },
    source: {
      control: false,
      description: "",
      type: { name: "other", value: "VideoSource", required: true },
      table: { type: { summary: "VideoSource" } },
    },
    height: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "220" },
      },
    },
    autoPlay: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    loop: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    muted: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    nativeControls: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    contentFit: {
      control: "select",
      options: ["fill", "contain", "cover"],
      description: "",
      type: {
        name: "enum",
        value: ["fill", "contain", "cover"],
        required: false,
      },
      table: {
        type: { summary: '"fill" | "contain" | "cover" | undefined' },
        defaultValue: { summary: '"contain"' },
      },
    },
    onPlayingChange: {
      control: false,
      description: "Supplies a localized playback state to consumers.",
      type: {
        name: "other",
        value: "((playing: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((playing: boolean) => void) | undefined" },
      },
    },
    onError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((message: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((message: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-advanced-media-videopreview",
    docs: {
      description: {
        component: "Video Preview using the supplied source, title.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="VideoPreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoPreview",
      fields: [
        { name: "source", expression: "null" },
        { name: "title", expression: '"Video preview"' },
      ],
      explicit: [],
      defaults: {
        title: '"Video preview"',
        height: "220",
        autoPlay: "false",
        loop: "false",
        muted: "false",
        nativeControls: "true",
        contentFit: '"contain"',
      },
      imports: 'import { VideoPreview } from "@orrb/pulse";',
      setup: "",
      code: "<VideoPreview source={null} />",
    },
  },
};
export const Example1: Story = {
  name: "Muted playback",
  args: { muted: true },
  render: (args) => <InteractiveExample name="VideoPreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoPreview",
      fields: [
        { name: "source", expression: "null" },
        { name: "title", expression: '"Video preview"' },
      ],
      explicit: ["muted"],
      defaults: {
        title: '"Video preview"',
        height: "220",
        autoPlay: "false",
        loop: "false",
        muted: "false",
        nativeControls: "true",
        contentFit: '"contain"',
      },
      imports: 'import { VideoPreview } from "@orrb/pulse";',
      setup: "",
      code: "<VideoPreview source={null} muted />",
    },
  },
};
export const Example2: Story = {
  name: "Cover fit",
  args: { contentFit: "cover" },
  render: (args) => <InteractiveExample name="VideoPreview" args={args} />,
  parameters: {
    pulseUsage: {
      name: "VideoPreview",
      fields: [
        { name: "source", expression: "null" },
        { name: "title", expression: '"Video preview"' },
      ],
      explicit: ["contentFit"],
      defaults: {
        title: '"Video preview"',
        height: "220",
        autoPlay: "false",
        loop: "false",
        muted: "false",
        nativeControls: "true",
        contentFit: '"contain"',
      },
      imports: 'import { VideoPreview } from "@orrb/pulse";',
      setup: "",
      code: '<VideoPreview source={null} contentFit="cover" />',
    },
  },
};
