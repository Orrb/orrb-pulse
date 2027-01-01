import React from "react";
import { SharedActionControl } from "./SharedActionControl";
import type { ButtonProps } from "./Button.types";
/** Shared action presentation, keeping the original Button API. */
export function Button(props: ButtonProps) {
  return <SharedActionControl {...props} />;
}
