import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { portraitSampleUri } from "../../story-fixtures/media";
const meta = {
  title: "Atoms/Identity & status/Avatar",
  id: "molecules-display-avatar",
  component: getFixture("Avatar").component,
  args: {
    ...{
      verified: false,
      size: "medium",
      shape: "circle",
      imagePosition: "center",
      fallbackIcon: "user",
      appearance: "fill",
      bordered: false,
      withBadge: false,
      disabled: false,
    },
    ...getFixture("Avatar").props,
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xsmall", "small", "medium", "large", "xlarge"],
      description: "Preset, or a diameter of at least 24 points.",
      type: {
        name: "enum",
        value: ["xsmall", "small", "medium", "large", "xlarge"],
        required: false,
      },
      table: {
        type: {
          summary:
            'number | "small" | "medium" | "large" | "xsmall" | "xlarge" | undefined',
        },
        defaultValue: { summary: '"medium"' },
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
    name: {
      control: "text",
      description: "Full name; provides the initials and the accessible label.",
      type: { name: "string", required: true },
      table: { type: { summary: "string" } },
    },
    id: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    verified: {
      control: "boolean",
      description:
        "Shows a verification mark. Set only from verified backend data.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    status: {
      control: "select",
      options: ["online", "offline", "away", "busy"],
      description: "Presence indicator.",
      type: {
        name: "enum",
        value: ["online", "offline", "away", "busy"],
        required: false,
      },
      table: { type: { summary: "AvatarStatus | undefined" } },
    },
    src: {
      control: "text",
      description: "Remote image URL; source takes precedence.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    shape: {
      control: "select",
      options: ["circle", "rounded", "square"],
      description: "",
      type: {
        name: "enum",
        value: ["circle", "rounded", "square"],
        required: false,
      },
      table: {
        type: { summary: '"circle" | "rounded" | "square" | undefined' },
        defaultValue: { summary: '"circle"' },
      },
    },
    imagePosition: {
      control: "select",
      options: ["center", "top", "bottom"],
      description: "Which part of a non-square photo stays visible.",
      type: {
        name: "enum",
        value: ["center", "top", "bottom"],
        required: false,
      },
      table: {
        type: { summary: '"center" | "top" | "bottom" | undefined' },
        defaultValue: { summary: '"center"' },
      },
    },
    initials: {
      control: "text",
      description:
        "Replaces the initials derived from name; up to four characters.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    fallbackIcon: {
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
      description: "Shown when the name has no usable letters.",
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
        required: false,
      },
      table: {
        type: { summary: "IconName | undefined" },
        defaultValue: { summary: '"user"' },
      },
    },
    appearance: {
      control: "select",
      options: ["fill", "strokeLight", "strokeDark"],
      description: "",
      type: {
        name: "enum",
        value: ["fill", "strokeLight", "strokeDark"],
        required: false,
      },
      table: {
        type: { summary: '"fill" | "strokeLight" | "strokeDark" | undefined' },
        defaultValue: { summary: '"fill"' },
      },
    },
    bordered: {
      control: "boolean",
      description: "Ring in the surface color, for overlapping avatars.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    withBadge: {
      control: "boolean",
      description:
        "Show badgeProps in the corner instead of status and verification.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    badgeProps: {
      control: "object",
      description: "",
      type: { name: "other", value: "BadgeProps | undefined", required: false },
      table: { type: { summary: "BadgeProps | undefined" } },
    },
    customColor: {
      control: "object",
      description: "Explicit fallback colors.",
      type: {
        name: "other",
        value: "{ bgColor: string; color: string; } | undefined",
        required: false,
      },
      table: {
        type: { summary: "{ bgColor: string; color: string; } | undefined" },
      },
    },
    avatarColor: {
      control: "select",
      options: [
        "complementary",
        "green",
        "yellow",
        "red",
        "blue",
        "gray",
        "lightGray",
        "orange",
        "brand",
        "purple",
        "black",
      ],
      description: "",
      type: {
        name: "enum",
        value: [
          "complementary",
          "green",
          "yellow",
          "red",
          "blue",
          "gray",
          "lightGray",
          "orange",
          "brand",
          "purple",
          "black",
        ],
        required: false,
      },
      table: { type: { summary: "BadgeColor | undefined" } },
    },
    dataTestId: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { disable: true, type: { summary: "string | undefined" } },
    },
    source: {
      control: false,
      description: "Local or remote image source.",
      type: {
        name: "other",
        value: "ImageSourcePropType | undefined",
        required: false,
      },
      table: { type: { summary: "ImageSourcePropType | undefined" } },
    },
    onPress: {
      control: false,
      description: "Makes the avatar a button with a 48-point target.",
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
    onImageLoad: {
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
    onImageError: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          '((error: import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").ImageErrorEvent) => void) | undefined',
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            '((error: import("C:/Users/Bharathsai.Inturi/Downloads/ORRB-Pulse-Expanded-Components/orrb-pulse/node_modules/react-native/types/index").ImageErrorEvent) => void) | undefined',
        },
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
    pulseDocId: "molecules-display-avatar",
    docs: {
      description: {
        component:
          "Represents a person with a photo, initials or an icon, plus optional presence and verification.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: [],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" />',
    },
  },
};
export const Example1: Story = {
  name: "Verified on",
  args: { verified: true },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["verified"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" verified />',
    },
  },
};
export const Example2: Story = {
  name: "Size: Xsmall",
  args: { size: "xsmall" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["size"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xsmall" />',
    },
  },
};
export const Example3: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["size"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="small" />',
    },
  },
};
export const Example4: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["size"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="medium" />',
    },
  },
};
export const Example5: Story = {
  name: "Size: Large",
  args: { size: "large" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["size"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="large" />',
    },
  },
};
export const Example6: Story = {
  name: "Size: Xlarge",
  args: { size: "xlarge" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["size"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" />',
    },
  },
};
export const Example7: Story = {
  name: "Shape: Circle",
  args: { shape: "circle" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["shape"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" shape="circle" />',
    },
  },
};
export const Example8: Story = {
  name: "Shape: Rounded",
  args: { shape: "rounded" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["shape"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" shape="rounded" />',
    },
  },
};
export const Example9: Story = {
  name: "Shape: Square",
  args: { shape: "square" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["shape"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" shape="square" />',
    },
  },
};
export const Example10: Story = {
  name: "Appearance: Fill",
  args: { appearance: "fill" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["appearance"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" appearance="fill" />',
    },
  },
};
export const Example11: Story = {
  name: "Appearance: Stroke light",
  args: { appearance: "strokeLight" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["appearance"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" appearance="strokeLight" />',
    },
  },
};
export const Example12: Story = {
  name: "Appearance: Stroke dark",
  args: { appearance: "strokeDark" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["appearance"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" appearance="strokeDark" />',
    },
  },
};
export const Example13: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["disabled"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" disabled />',
    },
  },
};
export const Example14: Story = {
  name: "Profile image",
  args: { src: portraitSampleUri },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["src"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" src="https://example.com/photo.jpg" />',
    },
  },
};
export const Example15: Story = {
  name: "Image kept at top",
  args: { src: portraitSampleUri, imagePosition: "top" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["src", "imagePosition"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar\n  name="Ananya Rao"\n  size="xlarge"\n  src="https://example.com/photo.jpg"\n  imagePosition="top"\n/>',
    },
  },
};
export const Example16: Story = {
  name: "Failed image",
  args: { src: "data:image/png;base64,invalid" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["src"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Ananya Rao" size="xlarge" src="https://example.com/photo.jpg" />',
    },
  },
};
export const Example17: Story = {
  name: "Icon fallback",
  args: { name: "" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["name"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="" size="xlarge" />',
    },
  },
};
export const Example18: Story = {
  name: "Verified and online",
  args: { src: portraitSampleUri, verified: true, status: "online" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["src", "verified", "status"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar\n  name="Ananya Rao"\n  size="xlarge"\n  src="https://example.com/photo.jpg"\n  verified\n  status="online"\n/>',
    },
  },
};
export const Example19: Story = {
  name: "Long name",
  args: { name: "Dr. Ananya Lakshmi Venkataraman Rao" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["name"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="Dr. Ananya Lakshmi Venkataraman Rao" size="xlarge" />',
    },
  },
};
export const Example20: Story = {
  name: "Hindi name",
  args: { name: "अनन्या राव" },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["name"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar name="अनन्या राव" size="xlarge" />',
    },
  },
};
export const Example21: Story = {
  name: "Custom color",
  args: { customColor: { bgColor: "#0F766E", color: "#FFFFFF" } },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["customColor"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar\n  name="Ananya Rao"\n  size="xlarge"\n  customColor={{\n    "bgColor": "#0F766E",\n    "color": "#FFFFFF"\n  }}\n/>',
    },
  },
};
export const Example22: Story = {
  name: "Badge",
  args: {
    withBadge: true,
    badgeProps: { variant: "standard", badgeContent: 3 },
  },
  render: (args) => <InteractiveExample name="Avatar" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Avatar",
      fields: [
        { name: "name", expression: '"Ananya Rao"' },
        { name: "size", expression: '"xlarge"' },
      ],
      explicit: ["withBadge", "badgeProps"],
      defaults: {
        verified: "false",
        size: '"medium"',
        shape: '"circle"',
        imagePosition: '"center"',
        fallbackIcon: '"user"',
        appearance: '"fill"',
        bordered: "false",
        withBadge: "false",
        disabled: "false",
      },
      imports: 'import { Avatar } from "@orrb/pulse";',
      setup: "",
      code: '<Avatar\n  name="Ananya Rao"\n  size="xlarge"\n  withBadge\n  badgeProps={{\n    "variant": "standard",\n    "badgeContent": 3\n  }}\n/>',
    },
  },
};
