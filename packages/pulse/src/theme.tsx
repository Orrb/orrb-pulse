import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useState,
} from "react";
import {
  AccessibilityInfo,
  useColorScheme,
  useWindowDimensions,
  Keyboard,
  Platform,
  Animated,
  Easing,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import { IconThemeProvider } from "@orrb/pulse-icons";
import {
  primitive,
  resolvePalette,
  resolveSemanticColors,
  obsidianMotion,
  obsidianTypography,
  type ThemeFamily,
  type SemanticColors,
  type Appearance,
  type ColorMode,
  type VisualStyle,
  type Palette,
} from "@orrb/pulse-designkit";
/** Locale preference for components that explicitly consume the theme locale. */
export type PulseLocale = "en-IN" | "hi-IN";
export type PulseTheme = {
  appearance: Appearance;
  visualStyle: VisualStyle;
  palette: Palette;
  tokens: typeof primitive;
  reducedMotion: boolean;
  reducedTransparency: boolean;
  themeFamily: ThemeFamily;
  locale: PulseLocale;
  semantic: SemanticColors;
  motion: typeof obsidianMotion;
  typography: typeof obsidianTypography;
};
export type PulseThemeProviderProps = React.PropsWithChildren<{
  /** Light, dark or follow the operating system. */
  colorMode?: ColorMode;
  /** Standard solid surfaces or glass material. */
  visualStyle?: VisualStyle;
  /** Six-digit hex override for the primary action. The foreground is selected for contrast. */
  accent?: string;
  /** True forces reduced motion; false never overrides the operating-system preference. */
  reducedMotion?: boolean;
  /** True forces opaque surfaces; false never overrides the operating-system preference. */
  reducedTransparency?: boolean;
  /** ORRB Obsidian is the default; legacy preserves the prior palette. */
  themeFamily?: ThemeFamily;
  /** Consumer locale preference, not an automatic translation of application content. */
  locale?: PulseLocale;
  /** Off disables animation; system follows the OS and reducedMotion. */
  motion?: "system" | "off";
  /** Fill creates a flex:1 root surface. None preserves the existing layout-transparent provider. */
  surface?: "none" | "fill";
  /** A brief opacity settle on theme changes, only when surface is fill. */
  transition?: "none" | "fade";
}>;
const defaultPalette = resolvePalette("light", undefined, "obsidian");
const Context = createContext<PulseTheme>({
  appearance: "light",
  visualStyle: "standard",
  palette: defaultPalette,
  tokens: primitive,
  reducedMotion: false,
  reducedTransparency: false,
  themeFamily: "obsidian",
  locale: "en-IN",
  semantic: resolveSemanticColors("light", defaultPalette, "obsidian"),
  motion: obsidianMotion,
  typography: obsidianTypography,
});
/**
 * Theme changes are atomic at the context boundary; the optional surface
 * settles with opacity only. No layout animation or per-frame color context updates.
 */
export function PulseThemeProvider({
  children,
  colorMode = "system",
  visualStyle = "standard",
  accent,
  reducedMotion,
  reducedTransparency,
  themeFamily = "obsidian",
  locale = "en-IN",
  motion: motionPreference = "system",
  surface = "none",
  transition = "none",
}: PulseThemeProviderProps) {
  const system = useColorScheme();
  const parentTheme = useContext(Context);
  const [systemMotion, setMotion] = useState(false);
  const [systemTransparency, setTransparency] = useState(false);
  useEffect(() => {
    let live = true;
    let receivedEvent = false;
    const update = (v: boolean) => {
      receivedEvent = true;
      if (live) setMotion(v);
    };
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      update,
    );
    AccessibilityInfo.isReduceMotionEnabled()
      .then((v) => {
        if (live && !receivedEvent) setMotion(v);
      })
      .catch(() => {});
    return () => {
      live = false;
      subscription?.remove();
    };
  }, []);
  useEffect(() => {
    if (Platform.OS !== "ios") return;
    let live = true;
    let receivedEvent = false;
    const subscription = AccessibilityInfo.addEventListener(
      "reduceTransparencyChanged",
      (v) => {
        receivedEvent = true;
        if (live) setTransparency(v);
      },
    );
    AccessibilityInfo.isReduceTransparencyEnabled()
      .then((v) => {
        if (live && !receivedEvent) setTransparency(v);
      })
      .catch(() => {});
    return () => {
      live = false;
      subscription?.remove();
    };
  }, []);
  const appearance: Appearance =
    colorMode === "system" ? (system === "dark" ? "dark" : "light") : colorMode;
  const shouldReduceMotion =
    motionPreference === "off" ||
    reducedMotion === true ||
    systemMotion ||
    parentTheme.reducedMotion;
  const shouldReduceTransparency =
    reducedTransparency === true ||
    systemTransparency ||
    parentTheme.reducedTransparency;
  const value = useMemo<PulseTheme>(() => {
    const palette = resolvePalette(appearance, accent, themeFamily);
    return {
      appearance,
      visualStyle,
      palette,
      tokens: primitive,
      reducedMotion: shouldReduceMotion,
      reducedTransparency: shouldReduceTransparency,
      themeFamily,
      locale,
      semantic: resolveSemanticColors(appearance, palette, themeFamily),
      motion: obsidianMotion,
      typography: obsidianTypography,
    };
  }, [
    appearance,
    visualStyle,
    accent,
    themeFamily,
    locale,
    shouldReduceMotion,
    shouldReduceTransparency,
  ]);
  const [opacity] = useState(() => new Animated.Value(1));
  const themeKey = [
    appearance,
    visualStyle,
    themeFamily,
    value.palette.primary,
    shouldReduceTransparency,
  ].join("|");
  const previousTheme = useRef(themeKey);
  useLayoutEffect(() => {
    const changed = previousTheme.current !== themeKey;
    previousTheme.current = themeKey;
    opacity.stopAnimation();
    opacity.setValue(1);
    if (
      !changed ||
      shouldReduceMotion ||
      surface !== "fill" ||
      transition !== "fade"
    )
      return;
    opacity.setValue(obsidianMotion.themeInitialOpacity);
    const animation = Animated.timing(opacity, {
      toValue: 1,
      duration: obsidianMotion.theme,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== "web",
    });
    animation.start();
    return () => animation.stop();
  }, [themeKey, shouldReduceMotion, surface, transition, opacity]);
  return (
    <Context.Provider value={value}>
      <IconThemeProvider palette={value.palette}>
        {surface === "fill" ? (
          <View
            style={{
              flex: 1,
              minWidth: 0,
              backgroundColor: value.palette.background,
            }}
          >
            <Animated.View style={{ flex: 1, minWidth: 0, opacity }}>
              {children}
            </Animated.View>
          </View>
        ) : (
          children
        )}
      </IconThemeProvider>
    </Context.Provider>
  );
}
export const useTheme = () => useContext(Context);
export const useColorMode = () => useTheme().appearance;
export const useVisualStyle = () => useTheme().visualStyle;
export const useReducedMotion = () => useTheme().reducedMotion;
export const useReducedTransparency = () => useTheme().reducedTransparency;
export const useAccessibility = () => {
  const { reducedMotion, reducedTransparency } = useTheme();
  return { reducedMotion, reducedTransparency };
};
export const useSafeArea = useSafeAreaInsets;
export function useResponsive() {
  const { width, height, fontScale } = useWindowDimensions();
  return {
    width,
    height,
    fontScale,
    compact: width < primitive.breakpoints.compact,
    expanded: width >= primitive.breakpoints.medium,
    landscape: width > height,
  };
}
export function useKeyboard() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const a = Keyboard.addListener("keyboardDidShow", () => setVisible(true)),
      b = Keyboard.addListener("keyboardDidHide", () => setVisible(false));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);
  return visible;
}
export function useDebounce<T>(value: T, delay = 250) {
  const [out, setOut] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setOut(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return out;
}
export function useDisclosure(initial = false) {
  const [open, setOpen] = useState(initial);
  return {
    open,
    show: () => setOpen(true),
    hide: () => setOpen(false),
    toggle: () => setOpen((v) => !v),
  };
}
export function useControlledState<T>(
  value: T | undefined,
  initial: T,
  onChange?: (v: T) => void,
) {
  const [local, setLocal] = useState(initial);
  return [
    value === undefined ? local : value,
    (v: T) => {
      if (value === undefined) setLocal(v);
      onChange?.(v);
    },
  ] as const;
}
export function useHaptics(enabled = true) {
  return () => {
    if (enabled && Platform.OS !== "web")
      void Haptics.selectionAsync().catch(() => {});
  };
}
export function useAnimation(initial = 0) {
  const [value] = useState(() => new Animated.Value(initial));
  const reduced = useReducedMotion();
  return {
    value,
    animate: (toValue: number, duration: number = primitive.motion.normal) => {
      value.stopAnimation();
      Animated.timing(value, {
        toValue,
        duration: reduced ? 0 : duration,
        useNativeDriver: true,
      }).start();
    },
  };
}
