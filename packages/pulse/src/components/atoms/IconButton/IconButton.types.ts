import type React from "react";
import type { ButtonProps } from "../Button";
export type IconButtonProps = Omit<ButtonProps, "label" | "icon"> & {
  label: string;
  icon: React.ReactNode;
};
