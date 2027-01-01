export type UsageField = { name: string; expression: string };
export function formatUsage(
  name: string,
  fields: UsageField[],
  args?: Record<string, unknown>,
  defaults?: Record<string, string>,
  explicit?: string[],
): string;
