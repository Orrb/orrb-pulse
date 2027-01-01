import React from "react";
import { useColorScheme } from "react-native";
import { resolvePalette, type Palette } from "@orrb/pulse-designkit";
const IconPalette = React.createContext<Palette | undefined>(undefined);
/** Optional icon-only provider for applications without the Pulse UI package. */
export function IconThemeProvider({
  palette,
  children,
}: React.PropsWithChildren<{ palette: Palette }>) {
  return (
    <IconPalette.Provider value={palette}>{children}</IconPalette.Provider>
  );
}
export function useIconPalette() {
  const palette = React.useContext(IconPalette);
  const appearance = useColorScheme() === "dark" ? "dark" : "light";
  return palette ?? resolvePalette(appearance, undefined, "obsidian");
}
