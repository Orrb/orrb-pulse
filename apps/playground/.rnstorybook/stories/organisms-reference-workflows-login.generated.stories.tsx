import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import { getFixture } from "../../story-fixtures/catalog";
import { InteractiveExample } from "../../story-fixtures/interactive";
const meta = {
  title: "Organisms/Workflows/Login",
  id: "organisms-reference-workflows-login",
  component: getFixture("Login").component,
  args: {
    ...{
      title: "Welcome back",
      subtitle: "Sign in to ORRB",
      identifierLabel: "Email or username",
      loading: false,
    },
    ...getFixture("Login").props,
  },
  argTypes: {
    title: {
      control: "text",
      description: "Heading displayed by the component.",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Welcome back"' },
      },
    },
    loading: {
      control: "boolean",
      description: "Displays the loading state when true.",
      type: { name: "boolean", required: false },
      table: {
        type: { summary: "boolean | undefined" },
        defaultValue: { summary: "false" },
      },
    },
    error: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: { type: { summary: "string | undefined" } },
    },
    onSubmit: {
      control: false,
      description: "",
      type: {
        name: "other",
        value:
          "(credentials: { identifier: string; password: string; }) => void | Promise<void>",
        required: true,
      },
      table: {
        category: "Events",
        type: {
          summary:
            "(credentials: { identifier: string; password: string; }) => void | Promise<void>",
        },
      },
    },
    subtitle: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Sign in to ORRB"' },
      },
    },
    identifierLabel: {
      control: "text",
      description: "",
      type: { name: "string", required: false },
      table: {
        type: { summary: "string | undefined" },
        defaultValue: { summary: '"Email or username"' },
      },
    },
    onForgotPassword: {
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
  },
  parameters: {
    layout: "fullscreen",
    pulseDocId: "organisms-reference-workflows-login",
    docs: { description: { component: "Login using the supplied title." } },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  name: "Playground",
  args: {},
  render: (args) => <InteractiveExample name="Login" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Login",
      fields: [{ name: "onSubmit", expression: "async()=>undefined" }],
      explicit: [],
      defaults: {
        title: '"Welcome back"',
        subtitle: '"Sign in to ORRB"',
        identifierLabel: '"Email or username"',
        loading: "false",
      },
      imports: 'import { Login } from "@orrb/pulse";',
      setup: "",
      code: "<Login onSubmit={async()=>undefined} />",
    },
  },
};
export const Example1: Story = {
  name: "Validation error",
  args: { error: "Choose a valid pickup point" },
  render: (args) => <InteractiveExample name="Login" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Login",
      fields: [{ name: "onSubmit", expression: "async()=>undefined" }],
      explicit: ["error"],
      defaults: {
        title: '"Welcome back"',
        subtitle: '"Sign in to ORRB"',
        identifierLabel: '"Email or username"',
        loading: "false",
      },
      imports: 'import { Login } from "@orrb/pulse";',
      setup: "",
      code: '<Login onSubmit={async()=>undefined} error="Choose a valid pickup point" />',
    },
  },
};
export const Example2: Story = {
  name: "Loading on",
  args: { loading: true },
  render: (args) => <InteractiveExample name="Login" args={args} />,
  parameters: {
    pulseUsage: {
      name: "Login",
      fields: [{ name: "onSubmit", expression: "async()=>undefined" }],
      explicit: ["loading"],
      defaults: {
        title: '"Welcome back"',
        subtitle: '"Sign in to ORRB"',
        identifierLabel: '"Email or username"',
        loading: "false",
      },
      imports: 'import { Login } from "@orrb/pulse";',
      setup: "",
      code: "<Login onSubmit={async()=>undefined} loading />",
    },
  },
};
