import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Media & location/Media/PhotoGallery",
  id: "molecules-display-photogallery",
  component: getFixture("PhotoGallery").component,
  args: { ...{}, ...getFixture("PhotoGallery").props },
  argTypes: {
    images: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id: string; source: ImageSourcePropType; label: string; }[]",
        required: true,
      },
      table: {
        type: {
          summary:
            "{ id: string; source: ImageSourcePropType; label: string; }[]",
        },
      },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((id: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((id: string) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-display-photogallery",
    docs: {
      description: {
        component:
          "Compatibility name for ImageGallery. Uses the shared component implementation.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="PhotoGallery" args={args} />,
  parameters: {
    pulseUsage: {
      name: "PhotoGallery",
      fields: [
        {
          name: "images",
          expression: '[{id:"sample",source:sampleImage,label:"Sample photo"}]',
        },
        { name: "onSelect", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { PhotoGallery } from "@orrb/pulse";',
      setup:
        'const sampleImage = { uri: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mNgAAAAAgABSK+kcQAAAABJRU5ErkJggg==" };',
      code: '<PhotoGallery\n  images={[{id:"sample",source:sampleImage,label:"Sample photo"}]}\n  onSelect={() => undefined}\n/>',
    },
  },
};
