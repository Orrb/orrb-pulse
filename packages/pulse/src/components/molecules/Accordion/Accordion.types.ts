import type React from "react";

/** Supports both uncontrolled and controlled disclosure. */
export type AccordionProps = React.PropsWithChildren<{
  /** Visible heading of the disclosure. */
  title: string;
  /** Optional supporting information below the heading. */
  description?: string;
  /** Initial expansion when uncontrolled. */
  defaultOpen?: boolean;
  /** Current expansion when controlled. */
  open?: boolean;
  /** Called with the next expanded state when the header is activated. */
  onOpenChange?: (open: boolean) => void;
  /** Prevents opening or closing the section. */
  disabled?: boolean;
  /** Header and content density. */
  size?: "small" | "medium" | "large";
}>;
