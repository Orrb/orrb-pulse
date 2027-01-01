import React from "react";
import { useControlledState } from "../theme";
import { Stack, HStack, Surface, Caption, Text, Heading } from "./foundations";
import { Button, ToggleButtonGroup } from "./actions";
import { Modal } from "./overlays";
import { LinearProgress } from "./display";
import { SmartCapture } from "./reference-workflows";
import { VideoPreview } from "./advanced-media";
import type { Attachment } from "./media-location";

type Choice = { value: string; label: string };
type OptionsProps = {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options?: Choice[];
};
function CaptureOptions({
  label,
  value,
  defaultValue,
  onChange,
  options,
}: OptionsProps & { label: string; options: Choice[] }) {
  const [selected, set] = useControlledState(
    value,
    defaultValue ?? options[0]?.value ?? "",
    onChange,
  );
  return (
    <Stack gap={8}>
      <Caption>{label}</Caption>
      <ToggleButtonGroup options={options} value={selected} onChange={set} />
    </Stack>
  );
}
export function AudioOptions({
  options = [
    { label: "Microphone", value: "microphone" },
    { label: "System audio", value: "system" },
  ],
  ...props
}: OptionsProps) {
  return <CaptureOptions label="Audio source" options={options} {...props} />;
}
export function VideoOptions({
  options = [
    { label: "Camera", value: "camera" },
    { label: "Screen", value: "screen" },
  ],
  ...props
}: OptionsProps) {
  return <CaptureOptions label="Video source" options={options} {...props} />;
}
export function ScreenshotOptions({
  options = [
    { label: "Window", value: "window" },
    { label: "Entire screen", value: "screen" },
  ],
  ...props
}: OptionsProps) {
  return <CaptureOptions label="Capture area" options={options} {...props} />;
}
export function DeviceSettingsMenu({
  devices,
  value,
  defaultValue,
  onChange,
}: {
  devices: Choice[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
}) {
  return (
    <CaptureOptions
      label="Available devices"
      options={devices}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
    />
  );
}

export function AudioPlayer({
  title = "Audio recording",
  playing,
  duration = 0,
  position = 0,
  onPlay,
  onPause,
  onSeek,
}: {
  title?: string;
  playing?: boolean;
  duration?: number;
  position?: number;
  onPlay?: () => void;
  onPause?: () => void;
  onSeek?: (seconds: number) => void;
}) {
  const total = Number.isFinite(duration) ? Math.max(0, duration) : 0;
  const elapsed = Number.isFinite(position)
    ? Math.max(0, Math.min(total, position))
    : 0;
  const time = (n: number) =>
    Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
  return (
    <Surface>
      <Stack>
        <Heading variant="title">{title}</Heading>
        <LinearProgress value={total ? (elapsed / total) * 100 : 0} />
        <Caption>
          {time(elapsed)} / {time(total)}
        </Caption>
        <HStack wrap="wrap">
          <Button
            label="−10 seconds"
            variant="outline"
            disabled={!onSeek || elapsed === 0}
            onPress={() => onSeek?.(Math.max(0, elapsed - 10))}
          />
          <Button
            label={playing ? "Pause" : "Play"}
            disabled={playing ? !onPause : !onPlay}
            onPress={playing ? onPause : onPlay}
          />
          <Button
            label="+10 seconds"
            variant="outline"
            disabled={!onSeek || elapsed >= total}
            onPress={() => onSeek?.(Math.min(total, elapsed + 10))}
          />
        </HStack>
      </Stack>
    </Surface>
  );
}
type ToolbarProps = {
  onCapture?: () => void;
  onCancel?: () => void;
  disabled?: boolean;
  busy?: boolean;
};
export function CameraToolbarActions({
  onCapture,
  onCancel,
  disabled,
  busy,
}: ToolbarProps) {
  return (
    <HStack wrap="wrap">
      <Button
        label="Take photo"
        disabled={disabled || !onCapture}
        loading={busy}
        onPress={onCapture}
      />
      <Button
        label="Cancel"
        variant="outline"
        disabled={!onCancel}
        onPress={onCancel}
      />
    </HStack>
  );
}
export function ScreenshotToolbarActions({
  onCapture,
  onCancel,
  disabled,
  busy,
}: ToolbarProps) {
  return (
    <HStack wrap="wrap">
      <Button
        label="Capture screen"
        disabled={disabled || !onCapture}
        loading={busy}
        onPress={onCapture}
      />
      <Button
        label="Cancel"
        variant="outline"
        disabled={!onCancel}
        onPress={onCancel}
      />
    </HStack>
  );
}
type CaptureDialogProps = {
  open: boolean;
  onClose: () => void;
  onCapture?: (source: string) => void;
  onStop?: () => void;
  recording?: boolean;
  busy?: boolean;
  error?: string;
  children?: React.ReactNode;
};
function CaptureDialog({
  open,
  onClose,
  onCapture,
  onStop,
  recording,
  busy,
  error,
  children,
  kind,
}: CaptureDialogProps & { kind: "audio" | "video" | "screenshot" }) {
  const [source, setSource] = React.useState<string | undefined>();
  const options = { value: source, onChange: setSource };
  const fallback =
    kind === "audio" ? "microphone" : kind === "video" ? "camera" : "window";
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={kind === "screenshot" ? "Capture screenshot" : "Record " + kind}
    >
      <Stack>
        {kind === "audio" ? (
          <AudioOptions {...options} />
        ) : kind === "video" ? (
          <VideoOptions {...options} />
        ) : (
          <ScreenshotOptions {...options} />
        )}
        {children}
        {!!error && <Text tone="error">{error}</Text>}
        {!onCapture && !recording && (
          <Caption>Connect a capture adapter to enable recording.</Caption>
        )}
        <Button
          label={
            recording
              ? "Stop recording"
              : kind === "screenshot"
                ? "Capture"
                : "Start recording"
          }
          loading={busy}
          disabled={recording ? !onStop : !onCapture}
          onPress={recording ? onStop : () => onCapture?.(source ?? fallback)}
        />
      </Stack>
    </Modal>
  );
}
export function AudioCaptureModal(props: CaptureDialogProps) {
  return <CaptureDialog {...props} kind="audio" />;
}
export function AudioModal({
  open,
  onClose,
  ...props
}: React.ComponentProps<typeof AudioPlayer> & {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title="Audio preview">
      <AudioPlayer {...props} />
    </Modal>
  );
}
export function VideoModal({
  open,
  onClose,
  file,
  ...props
}: CaptureDialogProps & { file?: Attachment }) {
  return file ? (
    <Modal open={open} onClose={onClose} title="Video preview">
      <VideoPreview source={{ uri: file.uri }} title={file.name} />
    </Modal>
  ) : (
    <CaptureDialog {...props} open={open} onClose={onClose} kind="video" />
  );
}
export function ScreenshotModal(props: CaptureDialogProps) {
  return <CaptureDialog {...props} kind="screenshot" />;
}
export function SnapshotModal({
  open,
  onClose,
  onCapture,
  onError,
}: {
  open: boolean;
  onClose: () => void;
  onCapture: (file: Attachment) => void;
  onError: (message: string) => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title="Take a snapshot">
      <SmartCapture mode="camera" onCapture={onCapture} onError={onError} />
    </Modal>
  );
}
