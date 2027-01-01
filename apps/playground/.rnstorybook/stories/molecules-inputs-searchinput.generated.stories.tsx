import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
import { iconOptions, iconMapping } from "../../story-fixtures/icon-control";
const meta = {
  title: "Molecules/Forms/SearchInput",
  id: "molecules-inputs-searchinput",
  component: getFixture("SearchInput").component,
  args: {
    ...{
      expandable: false,
      clearable: true,
      defaultExpanded: false,
      collapseOnBlur: true,
    },
    ...getFixture("SearchInput").props,
  },
  argTypes: {
    label: {
      control: "text",
      description: "Visible label for the component.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    children: {
      control: false,
      description:
        "Native-only styled text children. Use value or defaultValue for cross-platform text inputs.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    value: {
      control: "text",
      description:
        "The value to show for the text input. TextInput is a controlled component,\nwhich means the native value will be forced to match this value prop if provided.\nFor most uses this works great, but in some cases this may cause flickering - one common cause is preventing edits by keeping value the same.\nIn addition to simply setting the same value, either set editable={false},\nor set/update maxLength to prevent unwanted edits without flicker.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    size: {
      control: "select",
      options: ["small", "medium"],
      description: "Component size preset.",
      type: { name: "enum", value: ["small", "medium"], required: false },
      table: { type: { summary: '"small" | "medium" | undefined' } },
    },
    disabled: {
      control: "boolean",
      description: "Dims the field and blocks editing.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    placeholder: {
      control: "text",
      description:
        "The string that will be rendered before text input has been entered",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    error: {
      control: "text",
      description:
        "Validation message; replaces helper and marks the field invalid.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    helper: {
      control: "text",
      description: "Supporting text below the field.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    allowFontScaling: {
      control: "boolean",
      description:
        "Specifies whether fonts should scale to respect Text Size accessibility settings.\nThe default is `true`.",
      type: { name: "boolean", required: false },
      table: { category: "Advanced", type: { summary: "boolean | undefined" } },
    },
    autoComplete: {
      control: "select",
      options: [
        "off",
        "email",
        "additional-name",
        "address-line1",
        "address-line2",
        "birthdate-day",
        "birthdate-full",
        "birthdate-month",
        "birthdate-year",
        "cc-csc",
        "cc-exp",
        "cc-exp-day",
        "cc-exp-month",
        "cc-exp-year",
        "cc-number",
        "cc-name",
        "cc-given-name",
        "cc-middle-name",
        "cc-family-name",
        "cc-type",
        "country",
        "current-password",
        "family-name",
        "gender",
        "given-name",
        "honorific-prefix",
        "honorific-suffix",
        "name",
        "name-family",
        "name-given",
        "name-middle",
        "name-middle-initial",
        "name-prefix",
        "name-suffix",
        "new-password",
        "nickname",
        "one-time-code",
        "organization",
        "organization-title",
        "password",
        "password-new",
        "postal-address",
        "postal-address-country",
        "postal-address-extended",
        "postal-address-extended-postal-code",
        "postal-address-locality",
        "postal-address-region",
        "postal-code",
        "street-address",
        "sms-otp",
        "tel",
        "tel-country-code",
        "tel-national",
        "tel-device",
        "url",
        "username",
        "username-new",
      ],
      description:
        "Specifies autocomplete hints for the system, so it can provide autofill.\nOn Android, the system will always attempt to offer autofill by using heuristics to identify the type of content.\nTo disable autocomplete, set autoComplete to off.\n\nThe following values work across platforms:\n\n- `additional-name`\n- `address-line1`\n- `address-line2`\n- `cc-number`\n- `country`\n- `current-password`\n- `email`\n- `family-name`\n- `given-name`\n- `honorific-prefix`\n- `honorific-suffix`\n- `name`\n- `new-password`\n- `off`\n- `one-time-code`\n- `postal-code`\n- `street-address`\n- `tel`\n- `username`\n\nThe following values work on iOS only:\n\n- `nickname`\n- `organization`\n- `organization-title`\n- `url`\n\nThe following values work on Android only:\n\n- `birthdate-day`\n- `birthdate-full`\n- `birthdate-month`\n- `birthdate-year`\n- `cc-csc`\n- `cc-exp`\n- `cc-exp-day`\n- `cc-exp-month`\n- `cc-exp-year`\n- `gender`\n- `name-family`\n- `name-given`\n- `name-middle`\n- `name-middle-initial`\n- `name-prefix`\n- `name-suffix`\n- `password`\n- `password-new`\n- `postal-address`\n- `postal-address-country`\n- `postal-address-extended`\n- `postal-address-extended-postal-code`\n- `postal-address-locality`\n- `postal-address-region`\n- `sms-otp`\n- `tel-country-code`\n- `tel-national`\n- `tel-device`\n- `username-new`",
      type: {
        name: "enum",
        value: [
          "off",
          "email",
          "additional-name",
          "address-line1",
          "address-line2",
          "birthdate-day",
          "birthdate-full",
          "birthdate-month",
          "birthdate-year",
          "cc-csc",
          "cc-exp",
          "cc-exp-day",
          "cc-exp-month",
          "cc-exp-year",
          "cc-number",
          "cc-name",
          "cc-given-name",
          "cc-middle-name",
          "cc-family-name",
          "cc-type",
          "country",
          "current-password",
          "family-name",
          "gender",
          "given-name",
          "honorific-prefix",
          "honorific-suffix",
          "name",
          "name-family",
          "name-given",
          "name-middle",
          "name-middle-initial",
          "name-prefix",
          "name-suffix",
          "new-password",
          "nickname",
          "one-time-code",
          "organization",
          "organization-title",
          "password",
          "password-new",
          "postal-address",
          "postal-address-country",
          "postal-address-extended",
          "postal-address-extended-postal-code",
          "postal-address-locality",
          "postal-address-region",
          "postal-code",
          "street-address",
          "sms-otp",
          "tel",
          "tel-country-code",
          "tel-national",
          "tel-device",
          "url",
          "username",
          "username-new",
        ],
        required: false,
      },
      table: {
        type: {
          summary:
            '"off" | "email" | "additional-name" | "address-line1" | "address-line2" | "birthdate-day" | "birthdate-full" | "birthdate-month" | "birthdate-year" | "cc-csc" | "cc-exp" | "cc-exp-day" | "cc-exp-month" | "cc-exp-year" | "cc-number" | "cc-name" | "cc-given-name" | "cc-middle-name" | "cc-family-name" | "cc-type" | "country" | "current-password" | "family-name" | "gender" | "given-name" | "honorific-prefix" | "honorific-suffix" | "name" | "name-family" | "name-given" | "name-middle" | "name-middle-initial" | "name-prefix" | "name-suffix" | "new-password" | "nickname" | "one-time-code" | "organization" | "organization-title" | "password" | "password-new" | "postal-address" | "postal-address-country" | "postal-address-extended" | "postal-address-extended-postal-code" | "postal-address-locality" | "postal-address-region" | "postal-code" | "street-address" | "sms-otp" | "tel" | "tel-country-code" | "tel-national" | "tel-device" | "url" | "username" | "username-new" | undefined',
        },
      },
    },
    defaultValue: {
      control: "text",
      description:
        "Provides an initial value that will change when the user starts typing.\nUseful for simple use-cases where you don't want to deal with listening to events\nand updating the value prop to keep the controlled state in sync.",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    editable: {
      control: "boolean",
      description: "If false, text is not editable. The default value is true.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    keyboardType: {
      control: "select",
      options: [
        "default",
        "url",
        "number-pad",
        "decimal-pad",
        "numeric",
        "email-address",
        "phone-pad",
        "visible-password",
        "ascii-capable",
        "numbers-and-punctuation",
        "name-phone-pad",
        "twitter",
        "web-search",
      ],
      description:
        "enum(\"default\", 'numeric', 'email-address', \"ascii-capable\", 'numbers-and-punctuation', 'url', 'number-pad', 'phone-pad', 'name-phone-pad',\n'decimal-pad', 'twitter', 'web-search', 'visible-password')\nDetermines which keyboard to open, e.g.numeric.\nThe following values work across platforms: - default - numeric - email-address - phone-pad\nThe following values work on iOS: - ascii-capable - numbers-and-punctuation - url - number-pad - name-phone-pad - decimal-pad - twitter - web-search\nThe following values work on Android: - visible-password",
      type: {
        name: "enum",
        value: [
          "default",
          "url",
          "number-pad",
          "decimal-pad",
          "numeric",
          "email-address",
          "phone-pad",
          "visible-password",
          "ascii-capable",
          "numbers-and-punctuation",
          "name-phone-pad",
          "twitter",
          "web-search",
        ],
        required: false,
      },
      table: { type: { summary: "KeyboardTypeOptions | undefined" } },
    },
    maxLength: {
      control: "number",
      description:
        "Limits the maximum number of characters that can be entered.\nUse this instead of implementing the logic in JS to avoid flicker.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    multiline: {
      control: "boolean",
      description:
        "If true, the text input can be multiple lines. The default value is false.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    secureTextEntry: {
      control: "boolean",
      description:
        "If true, the text input obscures the text entered so that sensitive text like passwords stay secure.\nThe default value is false.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    maxFontSizeMultiplier: {
      control: "number",
      description:
        "Specifies largest possible scale a font can reach when allowFontScaling is enabled. Possible values:\n- null/undefined (default): inherit from the parent node or the global default (0)\n- 0: no max, ignore parent/global default\n- >= 1: sets the maxFontSizeMultiplier of this node to this value",
      type: { name: "number", required: false },
      table: {
        category: "Advanced",
        type: { summary: "number | null | undefined" },
      },
    },
    numberOfLines: {
      control: "number",
      description:
        "Sets the number of lines for a TextInput.\nUse it with multiline set to true to be able to fill the lines.",
      type: { name: "number", required: false },
      table: { type: { summary: "number | undefined" } },
    },
    leading: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Content before the input.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    trailing: {
      control: "select",
      options: iconOptions,
      mapping: iconMapping,
      description: "Content after the input.",
      type: { name: "other", value: "React.ReactNode", required: false },
      table: { type: { summary: "React.ReactNode" } },
    },
    required: {
      control: "boolean",
      description: "Marks the label and announces the field as required.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    showCount: {
      control: "boolean",
      description: "Shows the character count; uses maxLength when supplied.",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    expandable: {
      control: "boolean",
      description:
        "Start as a compact search button; input expands on activation.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    clearable: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    expanded: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: { type: { summary: "boolean | undefined" } },
    },
    defaultExpanded: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    collapseOnBlur: {
      control: "boolean",
      description: "",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "true" },
      },
    },
    clearLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onChangeText: {
      control: false,
      description:
        "Callback that is called when the text input's text changes.\nChanged text is passed as an argument to the callback handler.",
      type: {
        name: "other",
        value: "((text: string) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((text: string) => void) | undefined" },
      },
    },
    onPress: {
      control: false,
      description: "Called when a single tap gesture is detected.",
      type: {
        name: "other",
        value:
          "((e: NativeSyntheticEvent<NativeTouchEvent>) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "((e: NativeSyntheticEvent<NativeTouchEvent>) => void) | undefined",
        },
      },
    },
    onExpandedChange: {
      control: false,
      description: "",
      type: {
        name: "other",
        value: "((expanded: boolean) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((expanded: boolean) => void) | undefined" },
      },
    },
    onClear: {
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
    onBlur: {
      control: false,
      description:
        "Callback that is called when the text input is blurred\n\nNote: If you are trying to find the last value of TextInput, you can use the `onEndEditing`\nevent, which is fired upon completion of editing.",
      type: {
        name: "other",
        value: "((e: BlurEvent) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((e: BlurEvent) => void) | undefined" },
      },
    },
    onFocus: {
      control: false,
      description: "Callback that is called when the text input is focused",
      type: {
        name: "other",
        value: "((e: FocusEvent) => void) | undefined",
        required: false,
      },
      table: {
        category: "Events",
        type: { summary: "((e: FocusEvent) => void) | undefined" },
      },
    },
    style: {
      control: false,
      description: "Styles",
      type: { name: "other", value: "StyleProp<TextStyle>", required: false },
      table: {
        category: "Advanced",
        type: { summary: "StyleProp<TextStyle>" },
      },
    },
    testID: {
      control: "text",
      description: "Used to locate this view in end-to-end tests",
      type: { name: "string", required: false },
      table: { category: "Advanced", type: { summary: "string | undefined" } },
    },
    accessibilityActions: {
      control: false,
      description:
        "Provides an array of custom actions available for accessibility.",
      type: {
        name: "other",
        value:
          "readonly Readonly<{ name: AccessibilityActionName | string; label?: string | undefined; }>[] | undefined",
        required: false,
      },
      table: {
        category: "Accessibility",
        type: {
          summary:
            "readonly Readonly<{ name: AccessibilityActionName | string; label?: string | undefined; }>[] | undefined",
        },
      },
    },
    accessibilityLabel: {
      control: "text",
      description:
        "Overrides the text that's read by the screen reader when the user interacts with the element. By default, the\nlabel is constructed by traversing all the children and accumulating all the Text nodes separated by space.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    accessibilityRole: {
      control: "select",
      options: [
        "search",
        "menu",
        "alert",
        "none",
        "button",
        "togglebutton",
        "link",
        "image",
        "keyboardkey",
        "text",
        "adjustable",
        "imagebutton",
        "header",
        "summary",
        "checkbox",
        "combobox",
        "menubar",
        "menuitem",
        "progressbar",
        "radio",
        "radiogroup",
        "scrollbar",
        "spinbutton",
        "switch",
        "tab",
        "tabbar",
        "tablist",
        "timer",
        "list",
        "toolbar",
      ],
      description:
        "Accessibility Role tells a person using either VoiceOver on iOS or TalkBack on Android the type of element that is focused on.",
      type: {
        name: "enum",
        value: [
          "search",
          "menu",
          "alert",
          "none",
          "button",
          "togglebutton",
          "link",
          "image",
          "keyboardkey",
          "text",
          "adjustable",
          "imagebutton",
          "header",
          "summary",
          "checkbox",
          "combobox",
          "menubar",
          "menuitem",
          "progressbar",
          "radio",
          "radiogroup",
          "scrollbar",
          "spinbutton",
          "switch",
          "tab",
          "tabbar",
          "tablist",
          "timer",
          "list",
          "toolbar",
        ],
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: "AccessibilityRole | undefined" },
      },
    },
    accessibilityState: {
      control: false,
      description:
        "Accessibility State tells a person using either VoiceOver on iOS or TalkBack on Android the state of the element currently focused on.",
      type: {
        name: "other",
        value: "AccessibilityState | undefined",
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: "AccessibilityState | undefined" },
      },
    },
    accessibilityHint: {
      control: "text",
      description:
        "An accessibility hint helps users understand what will happen when they perform an action on the accessibility element when that result is not obvious from the accessibility label.",
      type: { name: "string", required: false },
      table: {
        category: "Accessibility",
        type: { summary: "string | undefined" },
      },
    },
    accessibilityValue: {
      control: false,
      description:
        "Represents the current value of a component. It can be a textual description of a component's value, or for range-based components, such as sliders and progress bars,\nit contains range information (minimum, current, and maximum).",
      type: {
        name: "other",
        value: "AccessibilityValue | undefined",
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: "AccessibilityValue | undefined" },
      },
    },
    accessibilityLiveRegion: {
      control: "select",
      options: ["none", "polite", "assertive"],
      description:
        "Indicates to accessibility services whether the user should be notified\nwhen this view changes. Works for Android API >= 19 only.",
      type: {
        name: "enum",
        value: ["none", "polite", "assertive"],
        required: false,
      },
      table: {
        category: "Accessibility",
        type: { summary: '"none" | "polite" | "assertive" | undefined' },
      },
    },
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "molecules-inputs-searchinput",
    docs: {
      description: {
        component:
          "Compact-to-expanded search with vector icons, clear action and focused underline.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: [],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} />',
    },
  },
};
export const Example1: Story = {
  name: "Editable on",
  args: { editable: true },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["editable"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} editable />',
    },
  },
};
export const Example2: Story = {
  name: "Validation error",
  args: { error: "Choose a valid pickup point" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["error"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput\n  placeholder="Search rides"\n  onChangeText={() => undefined}\n  error="Choose a valid pickup point"\n/>',
    },
  },
};
export const Example3: Story = {
  name: "Size: Small",
  args: { size: "small" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} size="small" />',
    },
  },
};
export const Example4: Story = {
  name: "Size: Medium",
  args: { size: "medium" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["size"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} size="medium" />',
    },
  },
};
export const Example5: Story = {
  name: "Disabled on",
  args: { disabled: true },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["disabled"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} disabled />',
    },
  },
};
export const Example6: Story = {
  name: "Expandable on",
  args: { expandable: true },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["expandable"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} expandable />',
    },
  },
};
export const Example7: Story = {
  name: "Clearable off",
  args: { clearable: false },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["clearable"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} clearable={false} />',
    },
  },
};
export const Example8: Story = {
  name: "Expanded on",
  args: { expanded: true },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["expanded"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="Search rides" onChangeText={() => undefined} expanded />',
    },
  },
};
export const Example9: Story = {
  name: "Initially expanded",
  args: { expandable: true, defaultExpanded: true },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["expandable", "defaultExpanded"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput\n  placeholder="Search rides"\n  onChangeText={() => undefined}\n  expandable\n  defaultExpanded\n/>',
    },
  },
};
export const Example10: Story = {
  name: "Prefilled",
  args: { defaultValue: "Cyber Towers" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["defaultValue"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput\n  placeholder="Search rides"\n  onChangeText={() => undefined}\n  defaultValue="Cyber Towers"\n/>',
    },
  },
};
export const Example11: Story = {
  name: "No clear action",
  args: { clearable: false, defaultValue: "Cyber Towers" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["clearable", "defaultValue"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput\n  placeholder="Search rides"\n  onChangeText={() => undefined}\n  clearable={false}\n  defaultValue="Cyber Towers"\n/>',
    },
  },
};
export const Example12: Story = {
  name: "Read only",
  args: { editable: false, defaultValue: "Cyber Towers" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["editable", "defaultValue"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput\n  placeholder="Search rides"\n  onChangeText={() => undefined}\n  editable={false}\n  defaultValue="Cyber Towers"\n/>',
    },
  },
};
export const Example13: Story = {
  name: "Hindi",
  args: { placeholder: "यात्रा खोजें", label: "खोजें" },
  render: (args) => <InteractiveExample name="SearchInput" args={args} />,
  parameters: {
    pulseUsage: {
      name: "SearchInput",
      fields: [
        { name: "placeholder", expression: '"Search rides"' },
        { name: "onChangeText", expression: "()=>undefined" },
      ],
      explicit: ["placeholder", "label"],
      defaults: {
        expandable: "false",
        clearable: "true",
        defaultExpanded: "false",
        collapseOnBlur: "true",
      },
      imports: 'import { SearchInput } from "@orrb/pulse";',
      setup: "",
      code: '<SearchInput placeholder="यात्रा खोजें" onChangeText={() => undefined} label="खोजें" />',
    },
  },
};
