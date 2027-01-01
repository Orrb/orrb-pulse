import React from "react";
import { Box, Icon, useTheme, type IconName, type Tone } from "@orrb/pulse";
import { toneSurface } from "@orrb/pulse-designkit";
/** @internal Leading icon for ride cards. */
export function IconTile({
  name,
  tone,
  size = 44,
}: {
  name: IconName;
  tone?: Tone;
  size?: number;
}) {
  const { palette } = useTheme();
  return (
    <Box
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: toneSurface(palette, tone),
      }}
    >
      <Icon name={name} tone={tone} size={Math.round(size * 0.5)} />
    </Box>
  );
}
