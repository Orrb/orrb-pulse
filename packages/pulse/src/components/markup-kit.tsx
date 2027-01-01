import React from "react";
import { Image, Pressable, View } from "react-native";
import { useControlledState, useTheme } from "../theme";
import {
  Surface,
  Stack,
  HStack,
  Caption,
  Text,
  Heading,
  Box,
} from "./foundations";
import { Button, ToggleButtonGroup } from "./actions";
import { TextInput } from "./inputs";

export type MarkupTool = "pin" | "note" | "issue";
export type MarkupMarker = {
  id: string;
  x: number;
  y: number;
  tool: MarkupTool;
  label: string;
};
export type MarkupEvent = { id: string; label: string; timestamp: string };
const clamp = (v: number, min = 0, max = 1) =>
  Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : min;
const tools = [
  { value: "pin", label: "Pin" },
  { value: "note", label: "Note" },
  { value: "issue", label: "Issue" },
];
export function ToolPicker({
  value,
  defaultValue = "pin",
  onChange,
}: {
  value?: MarkupTool;
  defaultValue?: MarkupTool;
  onChange?: (tool: MarkupTool) => void;
}) {
  const [selected, set] = useControlledState(value, defaultValue, onChange);
  return (
    <ToggleButtonGroup
      options={tools}
      value={selected}
      onChange={(next) => set(next as MarkupTool)}
    />
  );
}
export function AnnotationOptionsPanel({
  tool,
  onToolChange,
  label,
  onLabelChange,
}: {
  tool?: MarkupTool;
  onToolChange?: (tool: MarkupTool) => void;
  label?: string;
  onLabelChange?: (label: string) => void;
}) {
  return (
    <Surface>
      <Stack>
        <Caption>Annotation type</Caption>
        <ToolPicker value={tool} onChange={onToolChange} />
        <TextInput
          label="Annotation label"
          value={label}
          onChangeText={onLabelChange}
        />
      </Stack>
    </Surface>
  );
}
export function ZoomControls({
  value,
  defaultValue = 1,
  onChange,
  min = 1,
  max = 3,
  step = 0.25,
}: {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const low = Math.max(0.25, Number.isFinite(min) ? min : 1);
  const high = Math.max(low, Number.isFinite(max) ? max : 3);
  const increment = Number.isFinite(step) && step > 0 ? step : 0.25;
  const [zoom, set] = useControlledState(value, defaultValue, onChange);
  const actual = clamp(zoom, low, high);
  return (
    <HStack wrap="wrap">
      <Button
        label="Zoom out"
        variant="outline"
        disabled={actual <= low}
        onPress={() => set(clamp(actual - increment, low, high))}
      />
      <Text>{Math.round(actual * 100)}%</Text>
      <Button
        label="Zoom in"
        variant="outline"
        disabled={actual >= high}
        onPress={() => set(clamp(actual + increment, low, high))}
      />
      <Button
        label="Reset"
        variant="ghost"
        onPress={() => set(clamp(1, low, high))}
      />
    </HStack>
  );
}
export function EditActions({
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
  onSave,
}: {
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  onSave?: () => void;
}) {
  return (
    <HStack wrap="wrap">
      <Button
        label="Undo"
        variant="outline"
        disabled={!canUndo || !onUndo}
        onPress={onUndo}
      />
      <Button
        label="Redo"
        variant="outline"
        disabled={!canRedo || !onRedo}
        onPress={onRedo}
      />
      <Button label="Save" disabled={!onSave} onPress={onSave} />
    </HStack>
  );
}
export function MarkupStage({
  imageUri,
  markers = [],
  selected,
  onSelect,
  onAdd,
  tool = "pin",
  zoom = 1,
}: {
  imageUri?: string;
  markers?: MarkupMarker[];
  selected?: string;
  onSelect?: (id: string) => void;
  onAdd?: (point: { x: number; y: number; tool: MarkupTool }) => void;
  tool?: MarkupTool;
  zoom?: number;
}) {
  const { palette } = useTheme();
  const [size, setSize] = React.useState({ width: 1, height: 1 });
  const scale = clamp(zoom, 1, 3);
  return (
    <Stack>
      <View
        style={{
          height: 240,
          overflow: "hidden",
          borderRadius: 12,
          backgroundColor: palette.muted,
        }}
        onLayout={(e) =>
          setSize({
            width: Math.max(1, e.nativeEvent.layout.width),
            height: Math.max(1, e.nativeEvent.layout.height),
          })
        }
      >
        <View style={{ width: "100%", height: "100%", transform: [{ scale }] }}>
          <Pressable
            accessibilityLabel="Annotation canvas"
            accessibilityRole="button"
            disabled={!onAdd}
            onPress={(e) =>
              onAdd?.({
                x: clamp(e.nativeEvent.locationX / size.width),
                y: clamp(e.nativeEvent.locationY / size.height),
                tool,
              })
            }
            style={{ flex: 1 }}
          >
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                resizeMode="stretch"
                style={{ width: "100%", height: "100%" }}
              />
            ) : (
              <View
                pointerEvents="none"
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Caption>Annotation canvas</Caption>
              </View>
            )}
          </Pressable>
          {markers.map((marker, index) => (
            <Pressable
              key={marker.id}
              accessibilityRole="button"
              accessibilityLabel={marker.label || "Annotation " + (index + 1)}
              accessibilityState={{ selected: selected === marker.id }}
              onPress={() => onSelect?.(marker.id)}
              style={{
                position: "absolute",
                left: clamp(marker.x) * size.width - 14,
                top: clamp(marker.y) * size.height - 14,
                width: 28,
                height: 28,
                borderRadius: 14,
                backgroundColor: palette.primary,
                borderWidth: selected === marker.id ? 3 : 1,
                borderColor: palette.surface,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: palette.onPrimary }}>{index + 1}</Text>
            </Pressable>
          ))}
        </View>
      </View>
      {onAdd && (
        <Caption>
          Select a point on the canvas, or use Add center marker.
        </Caption>
      )}
      {onAdd && (
        <Button
          label="Add center marker"
          variant="outline"
          onPress={() => onAdd({ x: 0.5, y: 0.5, tool })}
        />
      )}
    </Stack>
  );
}
export function MarkupPanel({
  markers = [],
  selected,
  onSelect,
  onRemove,
}: {
  markers?: MarkupMarker[];
  selected?: string;
  onSelect?: (id: string) => void;
  onRemove?: (id: string) => void;
}) {
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Annotations</Heading>
        {!markers.length && <Caption>No annotations yet</Caption>}
        {markers.map((marker, i) => (
          <HStack key={marker.id} wrap="wrap">
            <Box style={{ flex: 1 }}>
              <Button
                label={marker.label || "Annotation " + (i + 1)}
                variant={selected === marker.id ? "primary" : "outline"}
                onPress={() => onSelect?.(marker.id)}
                disabled={!onSelect}
              />
            </Box>
            {onRemove && (
              <Button
                label="Remove"
                variant="ghost"
                accessibilityLabel={
                  "Remove " + (marker.label || "annotation " + (i + 1))
                }
                onPress={() => onRemove(marker.id)}
              />
            )}
          </HStack>
        ))}
      </Stack>
    </Surface>
  );
}
export function MarkupTimeline({ events = [] }: { events?: MarkupEvent[] }) {
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Edit history</Heading>
        {events.length ? (
          events.map((event) => (
            <Stack key={event.id} gap={4}>
              <Text>{event.label}</Text>
              <Caption>{event.timestamp}</Caption>
            </Stack>
          ))
        ) : (
          <Caption>No edits recorded</Caption>
        )}
      </Stack>
    </Surface>
  );
}
export function ImageAnnotator({
  imageUri,
  markers,
  defaultMarkers = [],
  onChange,
  readOnly = false,
}: {
  imageUri?: string;
  markers?: MarkupMarker[];
  defaultMarkers?: MarkupMarker[];
  onChange?: (markers: MarkupMarker[]) => void;
  readOnly?: boolean;
}) {
  const [items, setItems] = useControlledState(
    markers,
    defaultMarkers,
    onChange,
  );
  const [tool, setTool] = React.useState<MarkupTool>("pin");
  const [label, setLabel] = React.useState("");
  const [selected, setSelected] = React.useState<string>();
  const [zoom, setZoom] = React.useState(1);
  const sequence = React.useRef(0);
  return (
    <Stack>
      {!readOnly && (
        <AnnotationOptionsPanel
          tool={tool}
          onToolChange={setTool}
          label={label}
          onLabelChange={setLabel}
        />
      )}
      <ZoomControls value={zoom} onChange={setZoom} />
      <MarkupStage
        imageUri={imageUri}
        markers={items}
        selected={selected}
        onSelect={setSelected}
        tool={tool}
        zoom={zoom}
        onAdd={
          readOnly
            ? undefined
            : (point) => {
                const id = "marker-" + Date.now() + "-" + sequence.current++;
                setItems([
                  ...items,
                  {
                    ...point,
                    id,
                    label: label.trim() || "Annotation " + (items.length + 1),
                  },
                ]);
                setSelected(id);
              }
        }
      />
      <MarkupPanel
        markers={items}
        selected={selected}
        onSelect={setSelected}
        onRemove={
          readOnly
            ? undefined
            : (id) => {
                setItems(items.filter((item) => item.id !== id));
                if (selected === id) setSelected(undefined);
              }
        }
      />
    </Stack>
  );
}
