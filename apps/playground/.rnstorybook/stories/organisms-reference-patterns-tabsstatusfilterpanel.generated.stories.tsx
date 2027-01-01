import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Application patterns/TabsStatusFilterPanel",
  id: "organisms-reference-patterns-tabsstatusfilterpanel",
  component: getFixture("TabsStatusFilterPanel").component,
  args: { ...{}, ...getFixture("TabsStatusFilterPanel").props },
  argTypes: {
    value: {
      control: "text",
      description: "Current value supplied to the component.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    tabs: {
      control: false,
      description: "",
      type: { name: "other", value: "Option[]", required: true },
      table: { type: { summary: "Option[]" } },
    },
    onChange: {
      control: false,
      description: "Called when the value changes.",
      type: { name: "other", value: "(value: string) => void", required: true },
      table: {
        category: "Events",
        type: { summary: "(value: string) => void" },
      },
    },
    filters: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/packages/pulse/src/components/reference-data").StatusFilterItem[]',
        required: true,
      },
      table: {
        type: {
          summary:
            'import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/packages/pulse/src/components/reference-data").StatusFilterItem[]',
        },
      },
    },
    activeStatus: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onStatusChange: {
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
    pulseDocId: "organisms-reference-patterns-tabsstatusfilterpanel",
    docs: {
      description: {
        component: "Tabs Status Filter Panel using the supplied value.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => (
    <InteractiveExample name="TabsStatusFilterPanel" args={args} />
  ),
  parameters: {
    pulseUsage: {
      name: "TabsStatusFilterPanel",
      fields: [
        {
          name: "tabs",
          expression:
            '[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]',
        },
        { name: "value", expression: '"morning"' },
        { name: "onChange", expression: "()=>undefined" },
        {
          name: "filters",
          expression: '[{id:"active",label:"Active",count:2}]',
        },
      ],
      explicit: [],
      defaults: {},
      imports: 'import { TabsStatusFilterPanel } from "@orrb/pulse";',
      setup: "",
      code: '<TabsStatusFilterPanel\n  tabs={[{label:"Morning commute",value:"morning"},{label:"Evening commute",value:"evening"}]}\n  value="morning"\n  onChange={() => undefined}\n  filters={[{id:"active",label:"Active",count:2}]}\n/>',
    },
  },
};
