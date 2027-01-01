import React from "react";
import { Icon, iconNames } from "@orrb/pulse-icons";
/** Select options for props that accept an icon element. */
export const iconOptions = ["none", ...iconNames];
export const iconMapping: Record<string, React.ReactNode> = Object.fromEntries([
  ["none", undefined],
  ...iconNames.map((name) => [name, <Icon key={name} name={name} />]),
]);
