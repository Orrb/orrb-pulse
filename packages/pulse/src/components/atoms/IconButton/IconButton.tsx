import React from "react";
import { SharedActionControl } from "../Button/SharedActionControl";
import type { IconButtonProps } from "./IconButton.types";
export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  children: _children,
  startIcon: _start,
  endIcon: _end,
  ...props
}: IconButtonProps) {
  return (
    <SharedActionControl
      {...props}
      label={label}
      children={icon}
      variant={variant}
      size={size}
      iconOnly
    />
  );
}
