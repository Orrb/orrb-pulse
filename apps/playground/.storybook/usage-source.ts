import {
  formatUsage,
  type UsageField,
} from "../story-fixtures/usage-format.mjs";
type Usage = {
  name: string;
  fields: UsageField[];
  defaults: Record<string, string>;
  explicit: string[];
  imports?: string;
  setup?: string;
};
const iconImport = 'import { Icon } from "@orrb/pulse-icons";';
/** Usage code for the args currently shown, with only the imports it needs. */
export function usageSource(story: {
  parameters: Record<string, unknown>;
  argTypes?: Record<string, { mapping?: unknown }>;
  args: Record<string, unknown>;
}): string | undefined {
  const usage = story.parameters.pulseUsage as Usage | undefined;
  if (!usage) return undefined;
  const args = { ...story.args };
  for (const [key, value] of Object.entries(args))
    if (story.argTypes?.[key]?.mapping && typeof value === "string")
      args[key] =
        value === "none" ? undefined : { jsx: `<Icon name="${value}" />` };
  const code = formatUsage(
    usage.name,
    usage.fields,
    args,
    usage.defaults,
    usage.explicit,
  );
  const imports =
    code.includes("<Icon ") && !usage.imports?.includes("{ Icon }")
      ? [usage.imports, iconImport].filter(Boolean).join("\n")
      : usage.imports;
  return [imports, usage.setup, code].filter(Boolean).join("\n\n");
}
