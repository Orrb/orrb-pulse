import React from "react";
import { Image, Linking } from "react-native";
import * as ImagePickerAPI from "expo-image-picker";
import * as DocumentPickerAPI from "expo-document-picker";
import * as Location from "expo-location";
import {
  Stack,
  HStack,
  Label,
  Caption,
  Surface,
  Box,
  NumericText,
} from "./foundations";
import { Button } from "./actions";
import { ListItem, LinearProgress, ImageViewer } from "./display";
import { BottomSheet } from "./overlays";
import { distance, duration } from "@orrb/pulse-designkit";
import { SearchInput } from "./inputs";
import { Icon } from "./icons";
import { useTheme } from "../theme";
export type Attachment = {
  name: string;
  uri: string;
  mimeType?: string;
  size?: number;
};
type PickerProps = {
  label?: string;
  onPick: (file: Attachment) => void;
  onError: (message: string) => void;
};
export function ImagePicker({
  label = "Choose image",
  onPick,
  onError,
}: PickerProps) {
  return (
    <Button
      label={label}
      variant="outline"
      onPress={() => {
        void ImagePickerAPI.launchImageLibraryAsync({
          mediaTypes: ["images"],
          quality: 0.8,
        })
          .then((r) => {
            if (!r.canceled) {
              const a = r.assets[0];
              if (a)
                onPick({
                  name: a.fileName ?? "Image",
                  uri: a.uri,
                  mimeType: a.mimeType,
                  size: a.fileSize,
                });
            }
          })
          .catch(() => onError("Unable to open gallery"));
      }}
    />
  );
}
export function CameraPicker({
  label = "Take photo",
  onPick,
  onError,
}: PickerProps) {
  return (
    <Button
      label={label}
      variant="outline"
      onPress={() => {
        void (async () => {
          const p = await ImagePickerAPI.requestCameraPermissionsAsync();
          if (!p.granted) {
            onError("Camera permission denied");
            return;
          }
          const r = await ImagePickerAPI.launchCameraAsync({ quality: 0.8 });
          const a = r.assets?.[0];
          if (a)
            onPick({
              name: a.fileName ?? "Photo",
              uri: a.uri,
              mimeType: a.mimeType,
              size: a.fileSize,
            });
        })().catch(() => onError("Unable to open camera"));
      }}
    />
  );
}
export function DocumentPicker({
  label = "Choose document",
  onPick,
  onError,
}: PickerProps) {
  return (
    <Button
      label={label}
      variant="outline"
      onPress={() => {
        void DocumentPickerAPI.getDocumentAsync({ copyToCacheDirectory: true })
          .then((r) => {
            const f = r.assets?.[0];
            if (f) onPick(f);
          })
          .catch(() => onError("Unable to open file picker"));
      }}
    />
  );
}
export function AttachmentCard({
  file,
  onRemove,
  onOpen,
}: {
  file: Attachment;
  onRemove?: () => void;
  onOpen?: (file: Attachment) => void;
}) {
  return (
    <Surface padding={8}>
      <ListItem
        title={file.name}
        subtitle={file.mimeType ?? "File"}
        onPress={onOpen ? () => onOpen(file) : undefined}
        trailing={
          onRemove ? (
            <Button label="Remove" variant="ghost" onPress={onRemove} />
          ) : undefined
        }
      />
    </Surface>
  );
}
export function AttachmentList({
  files,
  onRemove,
}: {
  files: Attachment[];
  onRemove?: (uri: string) => void;
}) {
  return (
    <Stack>
      {files.map((f) => (
        <AttachmentCard
          key={f.uri}
          file={f}
          onRemove={onRemove ? () => onRemove(f.uri) : undefined}
        />
      ))}
    </Stack>
  );
}
export const UploadProgress = LinearProgress;
export function FileUploader({
  onUpload,
  onError,
  progress,
}: {
  onUpload: (file: Attachment) => void;
  onError: (message: string) => void;
  progress?: number;
}) {
  return (
    <Stack>
      <DocumentPicker
        label="Select file to upload"
        onPick={onUpload}
        onError={onError}
      />
      {progress !== undefined && <UploadProgress value={progress} />}
    </Stack>
  );
}
export function ProfilePhotoPicker({
  photo,
  onPick,
  onError,
}: PickerProps & { photo?: Attachment }) {
  return (
    <Stack>
      {photo && (
        <Image
          source={{ uri: photo.uri }}
          style={{ width: 88, height: 88, borderRadius: 44 }}
        />
      )}
      <ImagePicker
        label="Change profile photo"
        onPick={onPick}
        onError={onError}
      />
    </Stack>
  );
}
export function FileTypeIcon({ mimeType }: { mimeType?: string }) {
  return (
    <Label>
      {mimeType?.startsWith("image/")
        ? "IMG"
        : mimeType === "application/pdf"
          ? "PDF"
          : "FILE"}
    </Label>
  );
}
export function FullScreenImageViewer({
  open,
  onClose,
  source,
  label,
}: {
  open: boolean;
  onClose: () => void;
  source: React.ComponentProps<typeof ImageViewer>["source"];
  label: string;
}) {
  return (
    <BottomSheet title={label} open={open} onClose={onClose} fullScreen>
      <ImageViewer source={source} label={label} />
    </BottomSheet>
  );
}
export type Coordinate = { latitude: number; longitude: number };
export type LocationPlace = {
  id: string;
  label: string;
  address: string;
  coordinate?: Coordinate;
};
export type MapAdapter = {
  renderMap: (props: {
    markers: LocationPlace[];
    route?: Coordinate[];
    onSelect?: (marker: LocationPlace) => void;
  }) => React.ReactNode;
};
export function MapContainer({
  adapter,
  markers,
  route,
  onSelect,
}: {
  adapter: MapAdapter;
  markers: LocationPlace[];
  route?: Coordinate[];
  onSelect?: (marker: LocationPlace) => void;
}) {
  return (
    <Box style={{ height: 300, overflow: "hidden", borderRadius: 20 }}>
      {adapter.renderMap({ markers, route, onSelect })}
    </Box>
  );
}
export function CurrentLocationButton({
  onLocation,
  onError,
  label = "Use current location",
}: {
  onLocation: (coord: Coordinate) => void;
  onError: (message: string) => void;
  label?: string;
}) {
  const [busy, setBusy] = React.useState(false);
  const mounted = React.useRef(false);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return (
    <Button
      loading={busy}
      label={label}
      variant="secondary"
      onPress={() => {
        setBusy(true);
        void (async () => {
          const p = await Location.requestForegroundPermissionsAsync();
          if (!p.granted) {
            onError("Location permission denied");
            return;
          }
          const pos = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
          onLocation({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        })()
          .catch(() => onError("Location unavailable"))
          .finally(() => {
            if (mounted.current) setBusy(false);
          });
      }}
    />
  );
}
export function LocationSearch({
  query,
  onChange,
  results,
  onSelect,
}: {
  query: string;
  onChange: (v: string) => void;
  results: LocationPlace[];
  onSelect: (p: LocationPlace) => void;
}) {
  return (
    <Stack>
      <SearchInput label="Location" value={query} onChangeText={onChange} />
      {results.map((r) => (
        <ListItem
          key={r.id}
          title={r.label}
          subtitle={r.address}
          onPress={() => onSelect(r)}
        />
      ))}
    </Stack>
  );
}
export function LocationPicker({
  title,
  open,
  onClose,
  ...props
}: React.ComponentProps<typeof LocationSearch> & {
  title: string;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <BottomSheet title={title} open={open} onClose={onClose}>
      <LocationSearch
        {...props}
        onSelect={(p) => {
          props.onSelect(p);
          onClose();
        }}
      />
    </BottomSheet>
  );
}
export function AddressCard({
  place,
  onPress,
}: {
  place: LocationPlace;
  onPress?: () => void;
}) {
  return (
    <Surface>
      <ListItem
        title={place.label}
        subtitle={place.address}
        onPress={onPress}
      />
    </Surface>
  );
}
export const SavedLocationCard = AddressCard;
export function DistanceIndicator({ km }: { km: number }) {
  return <Caption>{distance(km)}</Caption>;
}
export function EstimatedArrivalIndicator({ minutes }: { minutes: number }) {
  return <Caption>ETA {duration(minutes)}</Caption>;
}
export type RouteSummaryProps = {
  origin: string;
  destination: string;
  km: number;
  minutes: number;
  originNote?: string;
  destinationNote?: string;
  walkingMeters?: number;
  walkingMinutes?: number;
  variant?: "compact" | "detailed";
  locale?: string;
  accessibilityLabel?: string;
  testID?: string;
  embedded?: boolean;
  showMetrics?: boolean;
};
export function RouteSummary({
  origin,
  destination,
  km,
  minutes,
  originNote,
  destinationNote,
  walkingMeters,
  walkingMinutes,
  variant = "detailed",
  locale,
  accessibilityLabel,
  testID,
  embedded = false,
  showMetrics = true,
}: RouteSummaryProps) {
  const { palette, locale: themeLocale } = useTheme();
  const lang = locale ?? themeLocale;
  const hi = lang.startsWith("hi");
  const known = (v: number | undefined): v is number =>
    typeof v === "number" && Number.isFinite(v) && v >= 0;
  const distanceText = (v: number) => {
    try {
      return distance(v, lang);
    } catch {
      return distance(v, themeLocale);
    }
  };
  const durationText = (v: number) =>
    hi
      ? duration(v).replace(" h ", " घं ").replace(" min", " मिनट")
      : duration(v);
  const fmtDistance = known(km) ? distanceText(km) : "—";
  const fmtDuration = known(minutes) ? durationText(minutes) : "—";
  const walk = [
    known(walkingMeters) ? distanceText(walkingMeters / 1000) : "",
    known(walkingMinutes)
      ? durationText(walkingMinutes) + (hi ? " पैदल" : " walk")
      : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const stop = (name: string, note: string | undefined, first: boolean) => (
    <HStack align="stretch" gap={12}>
      <Box
        style={{ width: 20, alignItems: "center", position: "relative" }}
        aria-hidden
      >
        {first && (
          <Box
            style={{
              position: "absolute",
              width: 1,
              backgroundColor: palette.border,
              top: 16,
              bottom: -12,
            }}
          />
        )}
        <Box
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            borderWidth: 2,
            borderColor: first ? palette.success : palette.secondary,
            backgroundColor: first ? palette.success : palette.surface,
            marginTop: 5,
          }}
        />
      </Box>
      <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
        <Label>
          {name || (hi ? "स्थान उपलब्ध नहीं" : "Location unavailable")}
        </Label>
        {variant === "detailed" && note && <Caption>{note}</Caption>}
        {first && variant === "detailed" && walk && <Caption>{walk}</Caption>}
      </Stack>
    </HStack>
  );
  const Container = embedded ? Box : Surface;
  return (
    <Container
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      padding={embedded ? 0 : variant === "compact" ? 12 : 16}
    >
      <Stack gap={12}>
        {stop(origin, originNote, true)}
        {stop(destination, destinationNote, false)}
        {showMetrics && (
          <HStack style={{ flexWrap: "wrap" }} justify="space-between" gap={8}>
            <HStack gap={6}>
              <Icon name="route" size={16} muted />
              <NumericText variant="caption">{fmtDistance}</NumericText>
            </HStack>
            <HStack gap={6}>
              <Icon name="clock" size={16} muted />
              <NumericText variant="caption">
                {known(minutes) ? (hi ? "समय " : "ETA ") + fmtDuration : "—"}
              </NumericText>
            </HStack>
          </HStack>
        )}
      </Stack>
    </Container>
  );
}
export function LocationPermissionState({
  onSettings,
}: {
  onSettings?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <Label>Location access is disabled</Label>
        <Caption>
          Choose an address manually or enable access in settings.
        </Caption>
        <Button
          label="Open settings"
          variant="outline"
          onPress={
            onSettings ??
            (() => {
              void Linking.openSettings().catch(() => {});
            })
          }
        />
      </Stack>
    </Surface>
  );
}
export const MapBottomSheet = BottomSheet;
