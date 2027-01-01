import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/PinchToZoom",
  id: "mobile-advanced-media-pinchtozoom",
  component: getFixture("PinchToZoom").component,
  args: {
    ...{
      label: "Zoomable image",
      minScale: 1,
      maxScale: 4,
      initialScale: 1,
      disabled: false,
      zoomStep: 0.25,
      height: 240,
      showControls: true,
    },
    ...getFixture("PinchToZoom").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Zoomable image"' },
      },
    },
    children: {
      control: false,
      description: "Content rendered inside the component.",
      type: { name: "other", value: "ReactNode", required: false },
      table: { type: { summary: "ReactNode" } },
    },
    disabled: {
      control: "boolean",
      description: "Disable direct gestures and adjustment controls.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    minScale: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    maxScale: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "4" },
      },
    },
    initialScale: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1" },
      },
    },
    zoomStep: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0.25" },
      },
    },
    height: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "240" },
      },
    },
    showControls: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    source: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "ImageSourcePropType | undefined",
        required: false,
      },
      table: { type: { summary: "ImageSourcePropType | undefined" } },
    },
    onScaleChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((scale: number) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((scale: number) => void) | undefined" },
      },
    },
    style: {
      control: false,
      description: "Additional native styles.",
      type: { name: "other", value: "StyleProp<ViewStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<ViewStyle>" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "mobile-advanced-media-pinchtozoom",
    docs: {
      description: {
        component: "Pinch To Zoom using the supplied source, label, children.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PinchToZoom" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PinchToZoom",
      fields: [
        { name: "source", expression: "{uri:mediaSampleUri}" },
        { name: "height", expression: "160" },
        { name: "onScaleChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        label: '"Zoomable image"',
        minScale: "1",
        maxScale: "4",
        initialScale: "1",
        disabled: "false",
        zoomStep: "0.25",
        height: "240",
        showControls: "true",
      },
      imports: 'import { PinchToZoom } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<PinchToZoom source={{uri:mediaSampleUri}} height={160} onScaleChange={() => undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="PinchToZoom" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PinchToZoom",
      fields: [
        { name: "source", expression: "{uri:mediaSampleUri}" },
        { name: "height", expression: "160" },
        { name: "onScaleChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        label: '"Zoomable image"',
        minScale: "1",
        maxScale: "4",
        initialScale: "1",
        disabled: "false",
        zoomStep: "0.25",
        height: "240",
        showControls: "true",
      },
      imports: 'import { PinchToZoom } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<PinchToZoom\n  source={{uri:mediaSampleUri}}\n  height={160}\n  onScaleChange={() => undefined}\n  disabled\n/>",
    },
  },
};
export const Example2: Story = {
  name: "Double initial zoom",
  args: { initialScale: 2 },
  render: (args) => <InteractiveExample name="PinchToZoom" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PinchToZoom",
      fields: [
        { name: "source", expression: "{uri:mediaSampleUri}" },
        { name: "height", expression: "160" },
        { name: "onScaleChange", expression: "()=>undefined" },
      ],
      explicit: ["initialScale"],
      defaults: {
        label: '"Zoomable image"',
        minScale: "1",
        maxScale: "4",
        initialScale: "1",
        disabled: "false",
        zoomStep: "0.25",
        height: "240",
        showControls: "true",
      },
      imports: 'import { PinchToZoom } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<PinchToZoom\n  source={{uri:mediaSampleUri}}\n  height={160}\n  onScaleChange={() => undefined}\n  initialScale={2}\n/>",
    },
  },
};
export const Example3: Story = {
  name: "Fine zoom steps",
  args: { zoomStep: 0.1 },
  render: (args) => <InteractiveExample name="PinchToZoom" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PinchToZoom",
      fields: [
        { name: "source", expression: "{uri:mediaSampleUri}" },
        { name: "height", expression: "160" },
        { name: "onScaleChange", expression: "()=>undefined" },
      ],
      explicit: ["zoomStep"],
      defaults: {
        label: '"Zoomable image"',
        minScale: "1",
        maxScale: "4",
        initialScale: "1",
        disabled: "false",
        zoomStep: "0.25",
        height: "240",
        showControls: "true",
      },
      imports: 'import { PinchToZoom } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<PinchToZoom\n  source={{uri:mediaSampleUri}}\n  height={160}\n  onScaleChange={() => undefined}\n  zoomStep={0.1}\n/>",
    },
  },
};
