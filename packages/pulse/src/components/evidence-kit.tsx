import React from "react";
import { useControlledState } from "../theme";
import { Surface, Stack, HStack, Heading, Caption, Text } from "./foundations";
import { Button } from "./actions";
import { TextInput } from "./inputs";
import { Modal, BottomSheet } from "./overlays";
import { EmptyState } from "./display";
import {
  Attachments,
  DocumentRenderer,
  EvidenceUpload,
} from "./reference-workflows";
import {
  CameraPicker,
  DocumentPicker,
  ImagePicker,
  type Attachment,
} from "./media-location";

export const AttachmentPreview = DocumentRenderer;

type EvidenceFilesProps = {
  /** Controlled list of files. Omit to manage files locally. */
  files?: Attachment[];
  defaultFiles?: Attachment[];
  onChange?: (files: Attachment[]) => void;
  onError?: (message: string) => void;
  readOnly?: boolean;
  maxFiles?: number;
};
type DialogProps = { open: boolean; onClose: () => void; title?: string };

export function CaptureEmptyState({
  title = "No evidence captured",
  description = "Add a photo, recording or document.",
  onAction,
}: {
  title?: string;
  description?: string;
  onAction?: () => void;
}) {
  return (
    <EmptyState
      title={title}
      description={description}
      actionLabel="Add evidence"
      onAction={onAction}
    />
  );
}

export function EvidenceUploadToolbar({
  onPick,
  onError,
  allowCamera = true,
  allowGallery = true,
  allowDocument = true,
}: {
  onPick: (file: Attachment) => void;
  onError: (message: string) => void;
  allowCamera?: boolean;
  allowGallery?: boolean;
  allowDocument?: boolean;
}) {
  return (
    <HStack wrap="wrap">
      {allowCamera && (
        <CameraPicker onPick={onPick} onError={onError} label="Camera" />
      )}
      {allowGallery && (
        <ImagePicker onPick={onPick} onError={onError} label="Gallery" />
      )}
      {allowDocument && (
        <DocumentPicker
          onPick={onPick}
          onError={onError}
          label="Browse files"
        />
      )}
    </HStack>
  );
}

export function EvidenceUploadV2({
  files,
  defaultFiles = [],
  onChange,
  onError,
  readOnly = false,
  maxFiles = 8,
  allowCamera = true,
  allowGallery = true,
}: EvidenceFilesProps & { allowCamera?: boolean; allowGallery?: boolean }) {
  const [items, set] = useControlledState(files, defaultFiles, onChange);
  const [error, setError] = React.useState("");
  return (
    <Stack>
      <EvidenceUpload
        files={items}
        onChange={(next) => {
          set(next);
          setError("");
        }}
        onError={(message) => {
          setError(message);
          onError?.(message);
        }}
        readOnly={readOnly}
        maxFiles={maxFiles}
        allowCamera={allowCamera}
        allowGallery={allowGallery}
      />
      {!!error && <Text tone="error">{error}</Text>}
    </Stack>
  );
}

export function EvidencePanel({
  title = "Evidence",
  files,
  defaultFiles = [],
  onChange,
  onError,
  readOnly,
  maxFiles,
}: EvidenceFilesProps & { title?: string }) {
  const [items, set] = useControlledState(files, defaultFiles, onChange);
  const [error, setError] = React.useState("");
  return (
    <Surface>
      <Stack>
        <Heading variant="title">{title}</Heading>
        <Attachments
          files={items}
          onChange={(next) => {
            set(next);
            setError("");
          }}
          onError={(message) => {
            setError(message);
            onError?.(message);
          }}
          readOnly={readOnly}
          maxFiles={maxFiles}
        />
        {!!error && <Text tone="error">{error}</Text>}
      </Stack>
    </Surface>
  );
}
export function AttachmentModal({
  open,
  onClose,
  title = "Attachments",
  ...props
}: DialogProps & EvidenceFilesProps) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <EvidencePanel {...props} title="Attached files" />
    </Modal>
  );
}
export function UploadAttachmentModal({
  open,
  onClose,
  title = "Upload attachments",
  ...props
}: DialogProps & EvidenceFilesProps) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <EvidenceUploadV2 {...props} />
    </Modal>
  );
}
export function EvidenceModal({
  open,
  onClose,
  title = "Evidence",
  ...props
}: DialogProps & EvidenceFilesProps) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <EvidencePanel {...props} title="Evidence files" />
    </Modal>
  );
}
export function EvidenceFloatingPanel({
  open,
  onClose,
  title = "Evidence",
  ...props
}: DialogProps & EvidenceFilesProps) {
  return (
    <BottomSheet open={open} onClose={onClose} title={title}>
      <EvidencePanel {...props} />
    </BottomSheet>
  );
}
export function EvidenceEditor({
  file,
  note,
  defaultNote = "",
  onChange,
  onSave,
  readOnly = false,
}: {
  file: Attachment;
  note?: string;
  defaultNote?: string;
  onChange?: (note: string) => void;
  onSave?: (note: string) => void;
  readOnly?: boolean;
}) {
  const [value, set] = useControlledState(note, defaultNote, onChange);
  return (
    <Surface>
      <Stack>
        <AttachmentPreview file={file} />
        <TextInput
          label="Evidence note"
          value={value}
          onChangeText={set}
          multiline
          editable={!readOnly}
        />
        <Caption>Notes are stored separately from the original file.</Caption>
        {!readOnly && onSave && (
          <Button label="Save note" onPress={() => onSave(value)} />
        )}
      </Stack>
    </Surface>
  );
}
