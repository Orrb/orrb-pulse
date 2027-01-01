import React from "react";
import {
  referenceIconMap,
  referenceIconData,
  type ReferenceIconName,
} from "./reference-icon-data";
import { GlyphSvg, type GlyphIconProps } from "./glyph-renderer";
export type { ReferenceIconName } from "./reference-icon-data";
export type { GlyphIconProps } from "./glyph-renderer";
export const referenceIconNames = Object.keys(
  referenceIconMap,
) as ReferenceIconName[];
export type ReferenceIconProps = GlyphIconProps & {
  /** Any named icon. Loads the whole set; import a named icon when it is known. */
  name: ReferenceIconName;
};
export function ReferenceIcon({
  name,
  size = 24,
  strokeWidth = 1.75,
  ...props
}: ReferenceIconProps) {
  return (
    <GlyphSvg
      nodes={referenceIconData[referenceIconMap[name]] ?? []}
      size={size}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}
/** @deprecated Import the named icon instead; this loads the whole set. */
export function createReferenceIcon(name: ReferenceIconName) {
  function NamedIcon(props: Omit<ReferenceIconProps, "name">) {
    return <ReferenceIcon name={name} {...props} />;
  }
  NamedIcon.displayName = name;
  return NamedIcon;
}
