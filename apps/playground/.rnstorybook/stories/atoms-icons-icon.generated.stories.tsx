import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Icons/Icon",
  id: "atoms-icons-icon",
  component: getFixture("Icon").component,
  args: {
    ...{ size: 22, strokeWidth: 1.75, filled: false, mirror: "never" },
    ...getFixture("Icon").props,
  },
  argTypes: {
    label: {
      control: "text",
      description:
        "Meaningful accessible name; omit for decorative icons inside labelled controls.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    size: {
      control: { type: "range", min: 12, max: 64, step: 1 },
      description: "Glyph dimension, not an interactive touch target.",
      type: { name: "other", value: "number | undefined", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "22" },
      },
    },
    tone: {
      control: "select",
      options: ["info", "neutral", "success", "warning", "error"],
      description: "Semantic colour role.",
      type: {
        name: "enum",
        value: ["info", "neutral", "success", "warning", "error"],
        required: false,
      },
      table: { type: { summary: "Tone | undefined" } },
    },
    name: {
      control: "select",
      options: [
        "search",
        "arrow-left",
        "arrow-right",
        "x",
        "check",
        "chevron-down",
        "chevron-right",
        "home",
        "car",
        "message",
        "user",
        "map-pin",
        "calendar",
        "clock",
        "plus",
        "minus",
        "shield",
        "bell",
        "settings",
        "location",
        "wallet",
        "star",
        "share",
        "copy",
        "menu",
        "route",
        "heart",
        "chevron-left",
        "arrow-up",
        "arrow-down",
        "alert",
        "info",
        "wifi-off",
        "eye",
        "eye-off",
        "phone",
      ],
      description: "Name to display.",
      type: {
        name: "enum",
        value: [
          "search",
          "arrow-left",
          "arrow-right",
          "x",
          "check",
          "chevron-down",
          "chevron-right",
          "home",
          "car",
          "message",
          "user",
          "map-pin",
          "calendar",
          "clock",
          "plus",
          "minus",
          "shield",
          "bell",
          "settings",
          "location",
          "wallet",
          "star",
          "share",
          "copy",
          "menu",
          "route",
          "heart",
          "chevron-left",
          "arrow-up",
          "arrow-down",
          "alert",
          "info",
          "wifi-off",
          "eye",
          "eye-off",
          "phone",
        ],
        required: true,
      },
      table: { type: { summary: "IconName" } },
    },
    color: {
      control: "color",
      description: "Explicit color; overrides the theme.",
      type: { name: "other", value: "string | undefined", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    muted: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    strokeWidth: {
      control: { type: "range", min: 0.5, max: 4, step: 0.25 },
      description: "Stroke in the 24-unit viewBox. Default: 1.75.",
      type: { name: "other", value: "number | undefined", required: false },
      table: {
        type: { summary: "number | undefined" },
        defaultValue: { summary: "1.75" },
      },
    },
    filled: {
      control: "boolean",
      description: "Fills closed glyphs such as star and heart.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    mirror: {
      control: "select",
      options: ["never", "auto", "always"],
      description:
        "Auto mirrors directional glyphs according to the native RTL setting.",
      type: {
        name: "enum",
        value: ["never", "auto", "always"],
        required: false,
      },
      table: {
        type: { summary: '"never" | "auto" | "always" | undefined' },
        defaultValue: { summary: '"never"' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "atoms-icons-icon",
    docs: {
      description: {
        component:
          "Crisp 24-unit vector glyphs with semantic color, optical sizing, stroke control, and explicit RTL mirroring.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: [],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={28} />',
    },
  },
};
export const Example1: Story = {
  name: "Glyph search",
  args: { name: "search" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={28} />',
    },
  },
};
export const Example2: Story = {
  name: "Glyph arrow-left",
  args: { name: "arrow-left" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="arrow-left" size={28} />',
    },
  },
};
export const Example3: Story = {
  name: "Glyph arrow-right",
  args: { name: "arrow-right" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="arrow-right" size={28} />',
    },
  },
};
export const Example4: Story = {
  name: "Glyph x",
  args: { name: "x" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="x" size={28} />',
    },
  },
};
export const Example5: Story = {
  name: "Glyph check",
  args: { name: "check" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="check" size={28} />',
    },
  },
};
export const Example6: Story = {
  name: "Glyph chevron-down",
  args: { name: "chevron-down" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="chevron-down" size={28} />',
    },
  },
};
export const Example7: Story = {
  name: "Glyph chevron-right",
  args: { name: "chevron-right" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="chevron-right" size={28} />',
    },
  },
};
export const Example8: Story = {
  name: "Glyph home",
  args: { name: "home" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="home" size={28} />',
    },
  },
};
export const Example9: Story = {
  name: "Glyph car",
  args: { name: "car" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="car" size={28} />',
    },
  },
};
export const Example10: Story = {
  name: "Glyph message",
  args: { name: "message" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="message" size={28} />',
    },
  },
};
export const Example11: Story = {
  name: "Glyph user",
  args: { name: "user" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="user" size={28} />',
    },
  },
};
export const Example12: Story = {
  name: "Glyph map-pin",
  args: { name: "map-pin" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="map-pin" size={28} />',
    },
  },
};
export const Example13: Story = {
  name: "Glyph calendar",
  args: { name: "calendar" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="calendar" size={28} />',
    },
  },
};
export const Example14: Story = {
  name: "Glyph clock",
  args: { name: "clock" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="clock" size={28} />',
    },
  },
};
export const Example15: Story = {
  name: "Glyph plus",
  args: { name: "plus" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="plus" size={28} />',
    },
  },
};
export const Example16: Story = {
  name: "Glyph minus",
  args: { name: "minus" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="minus" size={28} />',
    },
  },
};
export const Example17: Story = {
  name: "Glyph shield",
  args: { name: "shield" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="shield" size={28} />',
    },
  },
};
export const Example18: Story = {
  name: "Glyph bell",
  args: { name: "bell" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="bell" size={28} />',
    },
  },
};
export const Example19: Story = {
  name: "Glyph settings",
  args: { name: "settings" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="settings" size={28} />',
    },
  },
};
export const Example20: Story = {
  name: "Glyph location",
  args: { name: "location" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="location" size={28} />',
    },
  },
};
export const Example21: Story = {
  name: "Glyph wallet",
  args: { name: "wallet" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="wallet" size={28} />',
    },
  },
};
export const Example22: Story = {
  name: "Glyph star",
  args: { name: "star" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="star" size={28} />',
    },
  },
};
export const Example23: Story = {
  name: "Glyph share",
  args: { name: "share" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="share" size={28} />',
    },
  },
};
export const Example24: Story = {
  name: "Glyph copy",
  args: { name: "copy" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="copy" size={28} />',
    },
  },
};
export const Example25: Story = {
  name: "Glyph menu",
  args: { name: "menu" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="menu" size={28} />',
    },
  },
};
export const Example26: Story = {
  name: "Glyph route",
  args: { name: "route" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="route" size={28} />',
    },
  },
};
export const Example27: Story = {
  name: "Glyph heart",
  args: { name: "heart" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="heart" size={28} />',
    },
  },
};
export const Example28: Story = {
  name: "Glyph chevron-left",
  args: { name: "chevron-left" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="chevron-left" size={28} />',
    },
  },
};
export const Example29: Story = {
  name: "Glyph arrow-up",
  args: { name: "arrow-up" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="arrow-up" size={28} />',
    },
  },
};
export const Example30: Story = {
  name: "Glyph arrow-down",
  args: { name: "arrow-down" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="arrow-down" size={28} />',
    },
  },
};
export const Example31: Story = {
  name: "Glyph alert",
  args: { name: "alert" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="alert" size={28} />',
    },
  },
};
export const Example32: Story = {
  name: "Glyph info",
  args: { name: "info" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="info" size={28} />',
    },
  },
};
export const Example33: Story = {
  name: "Glyph wifi-off",
  args: { name: "wifi-off" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="wifi-off" size={28} />',
    },
  },
};
export const Example34: Story = {
  name: "Glyph eye",
  args: { name: "eye" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="eye" size={28} />',
    },
  },
};
export const Example35: Story = {
  name: "Glyph eye-off",
  args: { name: "eye-off" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="eye-off" size={28} />',
    },
  },
};
export const Example36: Story = {
  name: "Glyph phone",
  args: { name: "phone" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="phone" size={28} />',
    },
  },
};
export const Example37: Story = {
  name: "Size 16",
  args: { size: 16 },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["size"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={16} />',
    },
  },
};
export const Example38: Story = {
  name: "Size 22",
  args: { size: 22 },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["size"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={22} />',
    },
  },
};
export const Example39: Story = {
  name: "Size 28",
  args: { size: 28 },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["size"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={28} />',
    },
  },
};
export const Example40: Story = {
  name: "Muted glyph",
  args: { muted: true },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["muted"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={28} muted />',
    },
  },
};
export const Example41: Story = {
  name: "Verified state",
  args: { name: "shield", tone: "success" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "tone"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="shield" size={28} tone="success" />',
    },
  },
};
export const Example42: Story = {
  name: "Warning state",
  args: { name: "shield", tone: "warning" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "tone"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="shield" size={28} tone="warning" />',
    },
  },
};
export const Example43: Story = {
  name: "Error state",
  args: { name: "x", tone: "error" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "tone"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="x" size={28} tone="error" />',
    },
  },
};
export const Example44: Story = {
  name: "Informational state",
  args: { name: "bell", tone: "info" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "tone"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="bell" size={28} tone="info" />',
    },
  },
};
export const Example45: Story = {
  name: "Heavier stroke",
  args: { strokeWidth: 2.5 },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["strokeWidth"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="search" size={28} strokeWidth={2.5} />',
    },
  },
};
export const Example46: Story = {
  name: "Labeled image",
  args: { name: "route", label: "Trip route" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "label"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="route" size={28} label="Trip route" />',
    },
  },
};
export const Example47: Story = {
  name: "Mirrored direction",
  args: { name: "arrow-right", mirror: "always" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "mirror"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="arrow-right" size={28} mirror="always" />',
    },
  },
};
export const Example48: Story = {
  name: "Native RTL auto",
  args: { name: "arrow-left", mirror: "auto" },
  render: (args) => <InteractiveExample name="Icon" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Icon",
      fields: [
        { name: "name", expression: '"search"' },
        { name: "size", expression: "28" },
      ],
      explicit: ["name", "mirror"],
      defaults: {
        size: "22",
        strokeWidth: "1.75",
        filled: "false",
        mirror: '"never"',
      },
      imports: 'import { Icon } from "@orrb/pulse-icons";',
      setup: "",
      code: '<Icon name="arrow-left" size={28} mirror="auto" />',
    },
  },
};
