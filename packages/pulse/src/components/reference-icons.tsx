import React from "react";
import { PulseThemeProvider, useTheme } from "../theme";
import { MotionPressable } from "../motion";
import { ScrollView } from "react-native";
import {
  Box,
  Stack,
  HStack,
  Surface,
  Caption,
  Label,
  Text,
} from "./foundations";
import { SearchInput, SegmentedControl, Slider } from "./inputs";
import { CopyButton, Button } from "./actions";
import { Chip } from "./atoms/Chip";
import {
  Icon,
  ReferenceIcon,
  getIconCatalog,
  iconCategories,
  iconUsage,
  searchIcons,
  type IconCatalogEntry,
  type IconCategory,
} from "@orrb/pulse-icons";
export {
  ReferenceIcon,
  referenceIconNames,
  createReferenceIcon,
  type ReferenceIconName,
  type ReferenceIconProps,
} from "@orrb/pulse-icons";
const catalog = getIconCatalog();
function Glyph({
  icon,
  size,
  strokeWidth,
}: {
  icon: IconCatalogEntry;
  size: number;
  strokeWidth: number;
}) {
  return icon.kind === "core" ? (
    <Icon name={icon.name} size={size} strokeWidth={strokeWidth} />
  ) : (
    <ReferenceIcon name={icon.name} size={size} strokeWidth={strokeWidth} />
  );
}
const Tile = React.memo(function Tile({
  icon,
  size,
  strokeWidth,
  selected,
  onSelect,
}: {
  icon: IconCatalogEntry;
  size: number;
  strokeWidth: number;
  selected: boolean;
  onSelect: (icon: IconCatalogEntry) => void;
}) {
  const { palette } = useTheme();
  return (
    <MotionPressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => onSelect(icon)}
      style={{
        flexGrow: 1,
        flexBasis: 92,
        maxWidth: 132,
        minHeight: 96,
        padding: 8,
        gap: 8,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: selected ? palette.primary : palette.border,
        backgroundColor: selected ? palette.muted : palette.surface,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Glyph icon={icon} size={size} strokeWidth={strokeWidth} />
      <Caption numberOfLines={1} align="center" style={{ maxWidth: "100%" }}>
        {icon.name.replace(/Icon$/, "")}
      </Caption>
    </MotionPressable>
  );
});
function ThemeSample({
  mode,
  ...glyph
}: React.ComponentProps<typeof Glyph> & { mode: "light" | "dark" }) {
  return (
    <PulseThemeProvider colorMode={mode}>
      <Surface
        glass={false}
        radius={12}
        style={{
          flex: 1,
          height: 96,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Glyph {...glyph} />
      </Surface>
    </PulseThemeProvider>
  );
}
function CopyRow({ label, code }: { label: string; code: string }) {
  return (
    <HStack justify="space-between">
      <Stack gap={2} style={{ flex: 1 }}>
        <Caption>{label}</Caption>
        <Text selectable variant="small" style={{ fontFamily: "monospace" }}>
          {code}
        </Text>
      </Stack>
      <CopyButton value={code} />
    </HStack>
  );
}
export type IconCatalogueProps = {
  initialQuery?: string;
  initialCategory?: IconCategory;
  /** Icons mounted at once, from 1 to 96. */
  pageSize?: number;
  /** Preview size in points. */
  size?: number;
  strokeWidth?: number;
};
/** Searchable gallery of every public icon, with copyable code. */
export function IconCatalogue({
  initialQuery = "",
  initialCategory,
  pageSize = 48,
  size = 24,
  strokeWidth = 1.75,
}: IconCatalogueProps) {
  const [query, setQuery] = React.useState(initialQuery);
  const [category, setCategory] = React.useState(initialCategory);
  const [page, setPage] = React.useState(0);
  const [glyphSize, setGlyphSize] = React.useState(size);
  const [stroke, setStroke] = React.useState(strokeWidth);
  React.useEffect(() => setGlyphSize(size), [size]);
  React.useEffect(() => setStroke(strokeWidth), [strokeWidth]);
  React.useEffect(() => setCategory(initialCategory), [initialCategory]);
  const matches = React.useMemo(
    () => searchIcons(catalog, query, category),
    [query, category],
  );
  const [picked, setPicked] = React.useState<IconCatalogEntry>();
  const selected = picked ?? matches[0] ?? catalog[0]!;
  const limit = Math.max(1, Math.min(96, Math.floor(pageSize) || 48));
  const pages = Math.max(1, Math.ceil(matches.length / limit));
  const active = Math.min(pages - 1, page);
  const visible = matches.slice(active * limit, (active + 1) * limit);
  const code = iconUsage(selected, {
    size: glyphSize,
    strokeWidth: stroke === 1.75 ? undefined : stroke,
  });
  const choose = (next?: IconCategory) => {
    setCategory(next);
    setPicked(undefined);
    setPage(0);
  };
  return (
    <Stack gap={16}>
      <SearchInput
        accessibilityLabel="Search icons"
        placeholder="Search by name or keyword"
        value={query}
        onChangeText={(value) => {
          setQuery(value);
          setPicked(undefined);
          setPage(0);
        }}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <HStack gap={8}>
          <Chip
            size="small"
            label="All"
            selected={!category}
            onPress={() => choose()}
          />
          {iconCategories.map((name) => (
            <Chip
              key={name}
              size="small"
              label={name}
              selected={category === name}
              onPress={() => choose(name)}
            />
          ))}
        </HStack>
      </ScrollView>
      <Surface>
        <Stack gap={16}>
          <HStack gap={12}>
            <ThemeSample
              mode="light"
              icon={selected}
              size={glyphSize}
              strokeWidth={stroke}
            />
            <ThemeSample
              mode="dark"
              icon={selected}
              size={glyphSize}
              strokeWidth={stroke}
            />
          </HStack>
          <SegmentedControl
            accessibilityLabel="Icon size"
            value={String(glyphSize)}
            onChange={(value) => setGlyphSize(Number(value))}
            options={[16, 20, 24, 32].map((n) => ({
              label: String(n),
              value: String(n),
            }))}
          />
          <Slider
            label="Stroke width"
            min={0.5}
            max={4}
            step={0.25}
            value={stroke}
            onChange={setStroke}
          />
          <CopyRow label="Name" code={selected.name} />
          <CopyRow label="Import" code={code.importStatement} />
          <CopyRow label="Usage" code={code.usage} />
          <Caption>
            Props: size, color, strokeWidth, label
            {selected.kind === "core" ? ", tone, muted, filled, mirror" : ""}.
            Set label only when the icon has no nearby text.
          </Caption>
        </Stack>
      </Surface>
      <Label accessibilityLiveRegion="polite">
        {matches.length} {matches.length === 1 ? "icon" : "icons"}
      </Label>
      <Box direction="row" wrap="wrap" gap={8}>
        {visible.map((icon) => (
          <Tile
            key={icon.kind + icon.name}
            icon={icon}
            size={glyphSize}
            strokeWidth={stroke}
            selected={selected === icon}
            onSelect={setPicked}
          />
        ))}
      </Box>
      {!visible.length && (
        <Caption>
          No icons match. Try a simpler word or another category.
        </Caption>
      )}
      {pages > 1 && (
        <HStack justify="space-between">
          <Button
            variant="outline"
            label="Previous"
            disabled={active === 0}
            onPress={() => setPage(active - 1)}
          />
          <Caption tabular>
            {active + 1} / {pages}
          </Caption>
          <Button
            variant="outline"
            label="Next"
            disabled={active >= pages - 1}
            onPress={() => setPage(active + 1)}
          />
        </HStack>
      )}
    </Stack>
  );
}
