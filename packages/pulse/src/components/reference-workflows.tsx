import React from "react";
import { Image, Linking } from "react-native";
import { useControlledState, useTheme } from "../theme";
import {
  Box,
  Stack,
  HStack,
  Surface,
  Text,
  Caption,
  Heading,
} from "./foundations";
import { Button } from "./actions";
import { TextInput, TextArea, PasswordInput } from "./inputs";
import { BottomSheet, Modal, Select, type OverlayProps } from "./overlays";
import {
  AttachmentCard,
  AttachmentList,
  CameraPicker,
  DocumentPicker,
  ImagePicker,
  type Attachment,
} from "./media-location";
import { EmptyState, ErrorBoundary, LinearProgress } from "./display";
import { RichTextViewer, type RichTextBlock } from "./additions";
import { VideoPreview } from "./advanced-media";
import { TaskListItem } from "./future-patterns";

export function RichTextEditor({
  value,
  defaultValue = [{ type: "paragraph", text: "" }],
  onChange,
  readOnly = false,
  placeholder = "Write a note",
  maxBlocks = 30,
}: {
  value?: RichTextBlock[];
  defaultValue?: RichTextBlock[];
  onChange?: (blocks: RichTextBlock[]) => void;
  readOnly?: boolean;
  placeholder?: string;
  maxBlocks?: number;
}) {
  const [blocks, set] = useControlledState(value, defaultValue, onChange);
  const update = (i: number, patch: Partial<RichTextBlock>) =>
    set(blocks.map((b, j) => (j === i ? { ...b, ...patch } : b)));
  if (readOnly) return <RichTextViewer blocks={blocks} />;
  return (
    <Surface padding={12}>
      <Stack>
        {blocks.map((block, i) => (
          <Stack key={i} gap={4}>
            <HStack wrap="wrap">
              <Box style={{ flex: 1, minWidth: 100 }}>
                <Select
                  label={"Block " + (i + 1)}
                  value={block.type}
                  options={[
                    { label: "Paragraph", value: "paragraph" },
                    { label: "Heading", value: "heading" },
                    { label: "Bullet", value: "bullet" },
                    { label: "Quote", value: "quote" },
                  ]}
                  onChange={(v) =>
                    update(i, { type: v as RichTextBlock["type"] })
                  }
                />
              </Box>
              <Button
                label="Bold"
                variant={block.bold ? "primary" : "outline"}
                accessibilityState={{ selected: !!block.bold }}
                onPress={() => update(i, { bold: !block.bold })}
              />
              <Button
                label="Remove"
                variant="ghost"
                onPress={() => set(blocks.filter((_, j) => j !== i))}
              />
            </HStack>
            <TextArea
              accessibilityLabel={"Text block " + (i + 1)}
              placeholder={placeholder}
              value={block.text}
              onChangeText={(text) => update(i, { text })}
            />
          </Stack>
        ))}
        <Button
          label="Add text block"
          variant="outline"
          disabled={blocks.length >= maxBlocks}
          onPress={() => set([...blocks, { type: "paragraph", text: "" }])}
        />
      </Stack>
    </Surface>
  );
}
export function Attachments({
  files = [],
  onChange,
  onAdd,
  onRemove,
  onError,
  readOnly = false,
  maxFiles = 10,
  progress,
}: {
  files?: Attachment[];
  onChange?: (files: Attachment[]) => void;
  onAdd?: (file: Attachment) => void;
  onRemove?: (uri: string) => void;
  onError?: (message: string) => void;
  readOnly?: boolean;
  maxFiles?: number;
  progress?: number;
}) {
  const [preview, setPreview] = React.useState<Attachment | null>(null);
  const add = (file: Attachment) => {
    if (files.length >= maxFiles) {
      onError?.("Attachment limit reached");
      return;
    }
    if (files.some((f) => f.uri === file.uri)) {
      onError?.("File already attached");
      return;
    }
    onAdd?.(file);
    onChange?.([...files, file]);
  };
  return (
    <Stack>
      <Caption>
        {files.length} / {maxFiles} attachments
      </Caption>
      {files.map((file) => (
        <AttachmentCard
          key={file.uri}
          file={file}
          onOpen={setPreview}
          onRemove={
            readOnly
              ? undefined
              : () => {
                  onRemove?.(file.uri);
                  onChange?.(files.filter((f) => f.uri !== file.uri));
                }
          }
        />
      ))}
      {!files.length && <Caption>No attachments yet</Caption>}
      {!readOnly && files.length < maxFiles && (
        <DocumentPicker
          onPick={add}
          onError={onError ?? (() => undefined)}
          label="Add attachment"
        />
      )}
      {progress !== undefined && <LinearProgress value={progress} />}
      {preview && (
        <AttachmentPreviewModal
          file={preview}
          open={true}
          onClose={() => setPreview(null)}
        />
      )}
    </Stack>
  );
}
export const UploadFileList = AttachmentList;
export function DocumentRenderer({
  file,
  text,
  renderDocument,
  onError,
}: {
  file: Attachment;
  text?: string;
  renderDocument?: (file: Attachment) => React.ReactNode;
  onError?: (message: string) => void;
}) {
  const { palette } = useTheme();
  const mime = file.mimeType ?? "";
  const open = async () => {
    try {
      if (!/^(https?:\/\/|file:\/\/|content:\/\/|blob:)/i.test(file.uri))
        throw Error("Unsupported document location");
      await Linking.openURL(file.uri);
    } catch {
      onError?.("Unable to open document");
    }
  };
  return (
    <Stack>
      <Heading variant="title">{file.name}</Heading>
      {renderDocument ? (
        renderDocument(file)
      ) : mime.startsWith("image/") ? (
        <Image
          source={{ uri: file.uri }}
          resizeMode="contain"
          style={{
            height: 240,
            width: "100%",
            backgroundColor: palette.muted,
            borderRadius: 12,
          }}
        />
      ) : mime.startsWith("video/") ? (
        <VideoPreview source={{ uri: file.uri }} title={file.name} />
      ) : text !== undefined ? (
        <Text selectable>{text}</Text>
      ) : (
        <Surface>
          <Caption>Open this document in a compatible viewer.</Caption>
          <Button
            label="Open document"
            variant="outline"
            onPress={() => void open()}
          />
        </Surface>
      )}
    </Stack>
  );
}
export function AttachmentPreviewModal({
  open,
  onClose,
  file,
  text,
  renderDocument,
  onError,
}: React.ComponentProps<typeof DocumentRenderer> & {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title="Attachment preview">
      <DocumentRenderer
        file={file}
        text={text}
        renderDocument={renderDocument}
        onError={onError}
      />
    </Modal>
  );
}
export function EvidenceUpload({
  files = [],
  onChange,
  onError,
  allowCamera = true,
  allowGallery = true,
  readOnly = false,
  maxFiles = 8,
}: {
  files?: Attachment[];
  onChange?: (files: Attachment[]) => void;
  onError?: (message: string) => void;
  allowCamera?: boolean;
  allowGallery?: boolean;
  readOnly?: boolean;
  maxFiles?: number;
}) {
  const add = (f: Attachment) => {
    if (files.length >= maxFiles) {
      onError?.("Evidence limit reached");
      return;
    }
    if (!files.some((x) => x.uri === f.uri)) onChange?.([...files, f]);
  };
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Evidence</Heading>
        <Attachments
          files={files}
          onChange={onChange}
          onError={onError}
          readOnly={readOnly}
          maxFiles={maxFiles}
        />
        {!readOnly && files.length < maxFiles && (
          <HStack style={{ flexWrap: "wrap" }}>
            {allowCamera && (
              <CameraPicker
                onPick={add}
                onError={onError ?? (() => undefined)}
              />
            )}
            {allowGallery && (
              <ImagePicker
                onPick={add}
                onError={onError ?? (() => undefined)}
              />
            )}
          </HStack>
        )}
      </Stack>
    </Surface>
  );
}
export const EvidenceUploadBar = EvidenceUpload;
export function EvidenceAndAttachments({
  evidence,
  attachments,
  onEvidenceChange,
  onAttachmentsChange,
  onError,
  readOnly = false,
}: {
  evidence: Attachment[];
  attachments: Attachment[];
  onEvidenceChange?: (files: Attachment[]) => void;
  onAttachmentsChange?: (files: Attachment[]) => void;
  onError?: (message: string) => void;
  readOnly?: boolean;
}) {
  return (
    <Stack>
      <EvidenceUpload
        files={evidence}
        onChange={onEvidenceChange}
        onError={onError}
        readOnly={readOnly}
      />
      <Surface>
        <Stack>
          <Heading variant="title">Documents</Heading>
          <Attachments
            files={attachments}
            onChange={onAttachmentsChange}
            onError={onError}
            readOnly={readOnly}
          />
        </Stack>
      </Surface>
    </Stack>
  );
}
export function SmartCapture({
  onCapture,
  onError,
  mode = "image",
}: {
  onCapture: (file: Attachment) => void;
  onError: (message: string) => void;
  mode?: "image" | "document" | "camera";
}) {
  return (
    <Stack>
      {mode === "document" ? (
        <DocumentPicker onPick={onCapture} onError={onError} />
      ) : mode === "camera" ? (
        <CameraPicker onPick={onCapture} onError={onError} />
      ) : (
        <ImagePicker onPick={onCapture} onError={onError} />
      )}
    </Stack>
  );
}
export function Flyout(props: OverlayProps) {
  return <BottomSheet {...props} />;
}
export const FlyoutErrorBoundary = ErrorBoundary;
export const EmptyRecord = EmptyState;
export function Login({
  title = "Welcome back",
  subtitle = "Sign in to ORRB",
  identifierLabel = "Email or username",
  onSubmit,
  onForgotPassword,
  error,
  loading = false,
}: {
  title?: string;
  subtitle?: string;
  identifierLabel?: string;
  onSubmit: (credentials: {
    identifier: string;
    password: string;
  }) => void | Promise<void>;
  onForgotPassword?: () => void;
  error?: string;
  loading?: boolean;
}) {
  const [identifier, setIdentifier] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [failure, setFailure] = React.useState("");
  const signIn = async () => {
    setPending(true);
    setFailure("");
    try {
      await onSubmit({ identifier: identifier.trim(), password });
    } catch {
      setFailure("Unable to sign in. Please try again.");
    } finally {
      setPassword("");
      setPending(false);
    }
  };
  return (
    <Surface>
      <Stack gap={16}>
        <Heading>{title}</Heading>
        <Caption>{subtitle}</Caption>
        <TextInput
          label={identifierLabel}
          autoCapitalize="none"
          autoComplete="username"
          value={identifier}
          onChangeText={setIdentifier}
        />
        <PasswordInput
          label="Password"
          autoComplete="current-password"
          value={password}
          onChangeText={setPassword}
        />
        {(error || failure) && (
          <Text tone="error" accessibilityLiveRegion="polite">
            {error || failure}
          </Text>
        )}
        <Button
          label="Sign in"
          fullWidth
          loading={loading || pending}
          disabled={!identifier.trim() || !password}
          onPress={() => void signIn()}
        />
        {onForgotPassword && (
          <Button
            label="Forgot password?"
            variant="ghost"
            onPress={onForgotPassword}
          />
        )}
      </Stack>
    </Surface>
  );
}
export function ElectronicSignature({
  signer,
  meaning = "I confirm that I have reviewed this record.",
  onVerify,
  onSigned,
  onCancel,
  disabled = false,
}: {
  signer: string;
  meaning?: string;
  onVerify: (payload: {
    signer: string;
    password: string;
    reason: string;
  }) => Promise<boolean>;
  onSigned?: (signature: { signer: string; reason: string }) => void;
  onCancel?: () => void;
  disabled?: boolean;
}) {
  const [password, setPassword] = React.useState("");
  const [reason, setReason] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [done, setDone] = React.useState(false);
  const mounted = React.useRef(false);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const verify = async () => {
    if (busy || done) return;
    setBusy(true);
    setError("");
    try {
      if (await onVerify({ signer, password, reason: reason.trim() })) {
        setDone(true);
        onSigned?.({ signer, reason: reason.trim() });
      } else setError("Verification failed. Check your credentials.");
    } catch {
      setError("Verification unavailable. Try again.");
    } finally {
      setPassword("");
      if (mounted.current) setBusy(false);
    }
  };
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Electronic confirmation</Heading>
        <Text>{signer}</Text>
        <Caption>{meaning}</Caption>
        {done ? (
          <Text tone="success" accessibilityLiveRegion="polite">
            Confirmation verified
          </Text>
        ) : (
          <>
            <TextInput
              label="Reason"
              value={reason}
              onChangeText={setReason}
              editable={!disabled && !busy}
            />
            <PasswordInput
              label="Verify password"
              value={password}
              onChangeText={setPassword}
              editable={!disabled && !busy}
            />
            {error && (
              <Text tone="error" accessibilityLiveRegion="polite">
                {error}
              </Text>
            )}
            <Button
              label="Verify and confirm"
              disabled={disabled || !password || !reason.trim()}
              loading={busy}
              onPress={() => void verify()}
            />
            {onCancel && (
              <Button
                label="Cancel"
                variant="ghost"
                onPress={() => {
                  setPassword("");
                  onCancel();
                }}
              />
            )}
          </>
        )}
      </Stack>
    </Surface>
  );
}
/** Compatibility spelling from the reference public API. */
export const ElectonicSignature = ElectronicSignature;
export function TaskList({
  items,
  onChange,
}: {
  items: { id: string; title: string; done: boolean }[];
  onChange?: (id: string, done: boolean) => void;
}) {
  return (
    <Stack>
      {items.map((i) => (
        <TaskListItem key={i.id} item={i} onChange={onChange} />
      ))}
    </Stack>
  );
}
