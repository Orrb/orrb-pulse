import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Molecules/Forms/SegmentedControl",
  id: "molecules-inputs-segmentedcontrol",
  component: getFixture("SegmentedControl").component,
  args: { ...{ disabled: false }, ...getFixture("SegmentedControl").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    disabled: {
      control: "boolean",
      description: "Prevents user interaction when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    options: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    defaultValue: {
      control: "text",
      description: "Initial value for uncontrolled use.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    scrollable: {
      control: "boolean",
      description:
        "Use for longer option sets; keeps individual touch targets at least 48 points wide.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "options.length > 4" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((v: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((v: string) => void) | undefined" },
      },
    },
    accessibilityLabel: {
      control: "text",
      description: "Accessible name announced by assistive technology.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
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
    pulseDocId: "molecules-inputs-segmentedcontrol",
    docs: {
      description: {
        component:
          "Measured Gliding Tab selection with equal-width mobile segments and scrollable option sets.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]}\n  value="expanded"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]}\n  value="expanded"\n  onChange={() => undefined}\n  disabled\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Collapsed",
  args: { value: "collapsed" },
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]}\n  value="collapsed"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Active trip",
  args: { value: "active" },
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["value"],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]}\n  value="active"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Disabled option",
  args: {
    options: [
      { label: "Collapsed", value: "collapsed" },
      { label: "Expanded", value: "expanded" },
      { label: "Active trip", value: "active", disabled: true },
    ],
  },
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["options"],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[\n    {\n      "label": "Collapsed",\n      "value": "collapsed"\n    },\n    {\n      "label": "Expanded",\n      "value": "expanded"\n    },\n    {\n      "label": "Active trip",\n      "value": "active",\n      "disabled": true\n    }\n  ]}\n  value="expanded"\n  onChange={() => undefined}\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Scrollable",
  args: {
    scrollable: true,
    options: [
      { label: "Collapsed", value: "collapsed" },
      { label: "Expanded", value: "expanded" },
      { label: "Active trip", value: "active" },
      { label: "Completed", value: "completed" },
      { label: "Cancelled", value: "cancelled" },
    ],
  },
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["scrollable", "options"],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[\n    {\n      "label": "Collapsed",\n      "value": "collapsed"\n    },\n    {\n      "label": "Expanded",\n      "value": "expanded"\n    },\n    {\n      "label": "Active trip",\n      "value": "active"\n    },\n    {\n      "label": "Completed",\n      "value": "completed"\n    },\n    {\n      "label": "Cancelled",\n      "value": "cancelled"\n    }\n  ]}\n  value="expanded"\n  onChange={() => undefined}\n  scrollable\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Hindi",
  args: {
    options: [
      { label: "संक्षिप्त", value: "collapsed" },
      { label: "विस्तृत", value: "expanded" },
      { label: "सक्रिय यात्रा", value: "active" },
    ],
  },
  render: (args) => <InteractiveExample name="SegmentedControl" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SegmentedControl",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Collapsed",value:"collapsed"},{label:"Expanded",value:"expanded"},{label:"Active trip",value:"active"}]',
        },
        { name: "value", expression: '"expanded"' },
        { name: "onChange", expression: "()=>undefined" },
      ],
      explicit: ["options"],
      defaults: { disabled: "false", scrollable: "options.length > 4" },
      imports: 'import { SegmentedControl } from "@orrb/pulse";',
      setup: "",
      code: '<SegmentedControl\n  options={[\n    {\n      "label": "संक्षिप्त",\n      "value": "collapsed"\n    },\n    {\n      "label": "विस्तृत",\n      "value": "expanded"\n    },\n    {\n      "label": "सक्रिय यात्रा",\n      "value": "active"\n    }\n  ]}\n  value="expanded"\n  onChange={() => undefined}\n/>',
    },
  },
};
