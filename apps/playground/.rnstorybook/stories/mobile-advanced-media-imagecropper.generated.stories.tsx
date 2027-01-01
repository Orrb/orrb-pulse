import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/ImageCropper",
  id: "mobile-advanced-media-imagecropper",
  component: getFixture("ImageCropper").component,
  args: {
    ...{
      quality: 0.9,
      label: "Crop image",
      previewHeight: 230,
      format: "jpeg",
    },
    ...getFixture("ImageCropper").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Crop image"' },
      },
    },
    uri: {
      control: "text",
      description: "",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    onCrop: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(result: CropResult) => void",
        required: true,
      },
      table: {
        category: "Events",
        type: { summary: "(result: CropResult) => void" },
      },
    },
    imageWidth: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    imageHeight: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    aspectRatio: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    quality: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "0.9" },
      },
    },
    previewHeight: {
      control: "number",
      description: "",
      type: { name: "number", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "230" },
      },
    },
    format: {
      control: "select",
      options: ["jpeg", "png"],
      description:
        "Preserve transparency when exporting PNG. JPEG is the compatibility default.",
      type: { name: "enum", value: ["jpeg", "png"], required: false },
      table: {
        type: { summary: '"jpeg" | "png" | undefined' },
        defaultValue: { summary: '"jpeg"' },
      },
    },
    onCancel: {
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
    pulseDocId: "mobile-advanced-media-imagecropper",
    docs: {
      description: { component: "Image Cropper using the supplied label." },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="ImageCropper" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageCropper",
      fields: [
        { name: "uri", expression: "mediaSampleUri" },
        { name: "imageWidth", expression: "640" },
        { name: "imageHeight", expression: "400" },
        { name: "onCrop", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        quality: "0.9",
        label: '"Crop image"',
        previewHeight: "230",
        format: '"jpeg"',
      },
      imports: 'import { ImageCropper } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<ImageCropper\n  uri={mediaSampleUri}\n  imageWidth={640}\n  imageHeight={400}\n  onCrop={() => undefined}\n/>",
    },
  },
};
export const Example1: Story = {
  name: "Square crop",
  args: { aspectRatio: 1 },
  render: (args) => <InteractiveExample name="ImageCropper" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageCropper",
      fields: [
        { name: "uri", expression: "mediaSampleUri" },
        { name: "imageWidth", expression: "640" },
        { name: "imageHeight", expression: "400" },
        { name: "onCrop", expression: "()=>undefined" },
      ],
      explicit: ["aspectRatio"],
      defaults: {
        quality: "0.9",
        label: '"Crop image"',
        previewHeight: "230",
        format: '"jpeg"',
      },
      imports: 'import { ImageCropper } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<ImageCropper\n  uri={mediaSampleUri}\n  imageWidth={640}\n  imageHeight={400}\n  onCrop={() => undefined}\n  aspectRatio={1}\n/>",
    },
  },
};
export const Example2: Story = {
  name: "Wide crop",
  args: { aspectRatio: 1.7777777777777777 },
  render: (args) => <InteractiveExample name="ImageCropper" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageCropper",
      fields: [
        { name: "uri", expression: "mediaSampleUri" },
        { name: "imageWidth", expression: "640" },
        { name: "imageHeight", expression: "400" },
        { name: "onCrop", expression: "()=>undefined" },
      ],
      explicit: ["aspectRatio"],
      defaults: {
        quality: "0.9",
        label: '"Crop image"',
        previewHeight: "230",
        format: '"jpeg"',
      },
      imports: 'import { ImageCropper } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: "<ImageCropper\n  uri={mediaSampleUri}\n  imageWidth={640}\n  imageHeight={400}\n  onCrop={() => undefined}\n  aspectRatio={1.7777777777777777}\n/>",
    },
  },
};
export const Example3: Story = {
  name: "Transparent PNG",
  args: { format: "png" },
  render: (args) => <InteractiveExample name="ImageCropper" args={args} />,
  parameters: {
    pulseUsage: {
      name: "ImageCropper",
      fields: [
        { name: "uri", expression: "mediaSampleUri" },
        { name: "imageWidth", expression: "640" },
        { name: "imageHeight", expression: "400" },
        { name: "onCrop", expression: "()=>undefined" },
      ],
      explicit: ["format"],
      defaults: {
        quality: "0.9",
        label: '"Crop image"',
        previewHeight: "230",
        format: '"jpeg"',
      },
      imports: 'import { ImageCropper } from "@orrb/pulse";',
      setup:
        'const mediaSampleUri = "https://your-authorized-image.example/photo.png"; // replace with your image URI',
      code: '<ImageCropper\n  uri={mediaSampleUri}\n  imageWidth={640}\n  imageHeight={400}\n  onCrop={() => undefined}\n  format="png"\n/>',
    },
  },
};
