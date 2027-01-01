import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Navigation/AdaptiveMenu",
  id: "organisms-reference-controls-adaptivemenu",
  component: getFixture("AdaptiveMenu").component,
  args: {
    ...{
      variant: "default",
      multiple: false,
      searchable: false,
      enableSelectAll: false,
      noOptionsText: "No matching options",
      disabled: false,
    },
    ...getFixture("AdaptiveMenu").props,
  },
  argTypes: {
    value: {
      control: false,
      description: "Current value supplied to the component.",
      type: {
        name: "other",
        value: "string | string[] | undefined",
        required: false,
      },
      table: { type: { summary: "string | string[] | undefined" } },
    },
    variant: {
      control: "select",
      options: [
        "default",
        "group",
        "accordion",
        "multilevel",
        "country-select",
      ],
      description: "Visual or functional variant.",
      type: {
        name: "enum",
        value: [
          "default",
          "group",
          "accordion",
          "multilevel",
          "country-select",
        ],
        required: false,
      },
      table: {
        type: {
          summary:
            '"default" | "group" | "accordion" | "multilevel" | "country-select" | undefined',
        },
        defaultValue: { summary: '"default"' },
      },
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
    multiple: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    searchable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    enableSearch: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    enableCheckbox: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    enableSelectAll: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    noOptionsText: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"No matching options"' },
      },
    },
    options: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "(MenuOption | MenuGroup)[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "(MenuOption | MenuGroup)[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    groups: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "MenuGroup[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "MenuGroup[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    defaultValue: {
      control: false,
      description: "Initial value for uncontrolled use.",
      type: {
        name: "other",
        value: "string | string[] | undefined",
        required: false,
      },
      table: {
        type: { summary: "string | string[] | undefined" },
        defaultValue: { summary: "[]" },
      },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: {
        name: "other",
        value: "((value: string | string[]) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((value: string | string[]) => void) | undefined" },
      },
    },
    onSelect: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((option: MenuOption) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((option: MenuOption) => void) | undefined" },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-controls-adaptivemenu",
    docs: {
      description: {
        component: "Adaptive Menu using the supplied options, value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: [],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n/>',
    },
  },
};
export const Example1: Story = {
  name: "Variant: Default",
  args: { variant: "default" },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  variant="default"\n/>',
    },
  },
};
export const Example2: Story = {
  name: "Variant: Group",
  args: {
    variant: "group",
    options: [
      {
        title: "Rides",
        value: "rides",
        options: [
          { label: "Morning", value: "morning" },
          { label: "Evening", value: "evening" },
        ],
      },
    ],
  },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["variant", "options"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[\n    {\n      "title": "Rides",\n      "value": "rides",\n      "options": [\n        {\n          "label": "Morning",\n          "value": "morning"\n        },\n        {\n          "label": "Evening",\n          "value": "evening"\n        }\n      ]\n    }\n  ]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  variant="group"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Variant: Accordion",
  args: {
    variant: "accordion",
    options: [
      {
        title: "Rides",
        value: "rides",
        options: [
          { label: "Morning", value: "morning" },
          { label: "Evening", value: "evening" },
        ],
      },
    ],
  },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["variant", "options"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[\n    {\n      "title": "Rides",\n      "value": "rides",\n      "options": [\n        {\n          "label": "Morning",\n          "value": "morning"\n        },\n        {\n          "label": "Evening",\n          "value": "evening"\n        }\n      ]\n    }\n  ]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  variant="accordion"\n/>',
    },
  },
};
export const Example4: Story = {
  name: "Variant: Multilevel",
  args: {
    variant: "multilevel",
    options: [
      {
        title: "Rides",
        value: "rides",
        options: [
          { label: "Morning", value: "morning" },
          { label: "Evening", value: "evening" },
        ],
      },
    ],
  },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["variant", "options"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[\n    {\n      "title": "Rides",\n      "value": "rides",\n      "options": [\n        {\n          "label": "Morning",\n          "value": "morning"\n        },\n        {\n          "label": "Evening",\n          "value": "evening"\n        }\n      ]\n    }\n  ]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  variant="multilevel"\n/>',
    },
  },
};
export const Example5: Story = {
  name: "Variant: Country-select",
  args: { variant: "country-select" },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["variant"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  variant="country-select"\n/>',
    },
  },
};
export const Example6: Story = {
  name: "Multiple on",
  args: { multiple: true },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["multiple"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  multiple\n/>',
    },
  },
};
export const Example7: Story = {
  name: "Searchable on",
  args: { searchable: true },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["searchable"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n/>',
    },
  },
};
export const Example8: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["disabled"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  searchable\n  disabled\n/>',
    },
  },
};
export const Example9: Story = {
  name: "Multi-select with select all",
  args: { multiple: true, enableSelectAll: true, value: ["morning"] },
  render: (args) => <InteractiveExample name="AdaptiveMenu" args={args} />,
  parameters: {
    pulseUsage: {
      name: "AdaptiveMenu",
      fields: [
        {
          name: "options",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        { name: "searchable", expression: "true" },
      ],
      explicit: ["multiple", "enableSelectAll", "value"],
      defaults: {
        options: "[]",
        groups: "[]",
        variant: '"default"',
        defaultValue: "[]",
        multiple: "false",
        searchable: "false",
        enableSelectAll: "false",
        noOptionsText: '"No matching options"',
        disabled: "false",
      },
      imports: 'import { AdaptiveMenu } from "@orrb/pulse";',
      setup: "",
      code: '<AdaptiveMenu\n  options={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value={[\n    "morning"\n  ]}\n  onChange={() => undefined}\n  searchable\n  multiple\n  enableSelectAll\n/>',
    },
  },
};
