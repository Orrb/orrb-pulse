import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Lists/KeyValueList",
  id: "molecules-display-keyvaluelist",
  component: getFixture("KeyValueList").component,
  args: {
    ...{ layout: "inline", dividers: true },
    ...getFixture("KeyValueList").props,
  },
  argTypes: {
    items: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "{ id?: string; label: string; value: React.ReactNode; }[]",
        required: true,
      },
      table: {
        type: {
          summary: "{ id?: string; label: string; value: React.ReactNode; }[]",
        },
      },
    },
    layout: {
      control: "select",
      options: ["stacked", "inline"],
      description: "",
      type: { name: "enum", value: ["stacked", "inline"], required: false },
      table: {
        type: { summary: '"stacked" | "inline" | undefined' },
        defaultValue: { summary: '"inline"' },
      },
    },
    dividers: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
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
    pulseDocId: "molecules-display-keyvaluelist",
    docs: {
      description: {
        component: "Aligned label/value rows for mobile metadata.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="KeyValueList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KeyValueList",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]',
        },
      ],
      explicit: [],
      defaults: { layout: '"inline"', dividers: "true" },
      imports: 'import { KeyValueList } from "@orrb/pulse";',
      setup: "",
      code: '<KeyValueList\n  items={[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Stacked",
  args: { layout: "stacked" },
  render: (args) => <InteractiveExample name="KeyValueList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KeyValueList",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]',
        },
      ],
      explicit: ["layout"],
      defaults: { layout: '"inline"', dividers: "true" },
      imports: 'import { KeyValueList } from "@orrb/pulse";',
      setup: "",
      code: '<KeyValueList\n  items={[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]}\n  layout="stacked"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "No dividers",
  args: { dividers: false },
  render: (args) => <InteractiveExample name="KeyValueList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KeyValueList",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]',
        },
      ],
      explicit: ["dividers"],
      defaults: { layout: '"inline"', dividers: "true" },
      imports: 'import { KeyValueList } from "@orrb/pulse";',
      setup: "",
      code: '<KeyValueList\n  items={[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]}\n  dividers={false}\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Long values",
  args: {
    items: [
      {
        label: "Platform and safety service contribution",
        value: "₹12,345.00",
      },
      { label: "Pickup", value: "Cyber Towers security entrance, side gate" },
    ],
  },
  render: (args) => <InteractiveExample name="KeyValueList" args={args} />,
  parameters: {
    pulseUsage: {
      name: "KeyValueList",
      fields: [
        {
          name: "items",
          expression:
            '[{id:"base",label:"Base share",value:"₹110"},{id:"fee",label:"Platform & safety fee",value:"₹10"}]',
        },
      ],
      explicit: ["items"],
      defaults: { layout: '"inline"', dividers: "true" },
      imports: 'import { KeyValueList } from "@orrb/pulse";',
      setup: "",
      code: '<KeyValueList\n  items={[\n    {\n      "label": "Platform and safety service contribution",\n      "value": "₹12,345.00"\n    },\n    {\n      "label": "Pickup",\n      "value": "Cyber Towers security entrance, side gate"\n    }\n  ]}\n/>',
    },
  },
};
