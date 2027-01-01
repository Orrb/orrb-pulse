import React from "react";
import * as Clipboard from "expo-clipboard";
import { useControlledState } from "../theme";
import {
  Surface,
  Stack,
  HStack,
  Heading,
  Caption,
  Text,
  Box,
} from "./foundations";
import { Button, ToggleButtonGroup } from "./actions";
import { TextInput } from "./inputs";
import { Modal } from "./overlays";
import { Icon } from "./icons";
import { Accordion, KPICard, EmptyState, LinearProgress } from "./display";

export const ExpandCollapseSection = Accordion;
export const KPI = KPICard;

export function LinkModal({
  open,
  onClose,
  onSave,
  defaultUrl = "",
}: {
  open: boolean;
  onClose: () => void;
  onSave: (url: string) => void;
  defaultUrl?: string;
}) {
  const [url, setUrl] = React.useState(defaultUrl);
  const [error, setError] = React.useState("");
  React.useEffect(() => {
    if (open) {
      setUrl(defaultUrl);
      setError("");
    }
  }, [open, defaultUrl]);
  const save = () => {
    try {
      const parsed = new URL(url.trim());
      if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname)
        throw Error();
      onSave(parsed.href);
      onClose();
    } catch {
      setError("Enter a valid http or https URL.");
    }
  };
  return (
    <Modal open={open} onClose={onClose} title="Add link">
      <Stack>
        <TextInput
          label="URL"
          value={url}
          onChangeText={(v) => {
            setUrl(v);
            setError("");
          }}
          autoCapitalize="none"
          keyboardType="url"
          error={error || undefined}
        />
        <Button label="Save link" onPress={save} />
      </Stack>
    </Modal>
  );
}
export function RequestAccess({
  resource = "this resource",
  onRequest,
  loading = false,
  error,
}: {
  resource?: string;
  onRequest: (reason: string) => void;
  loading?: boolean;
  error?: string;
}) {
  const [reason, setReason] = React.useState("");
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Request access</Heading>
        <Text>You do not have access to {resource}.</Text>
        <TextInput
          label="Reason for access"
          multiline
          value={reason}
          onChangeText={setReason}
        />
        {error && <Text tone="error">{error}</Text>}
        <Button
          label="Send request"
          loading={loading}
          disabled={!reason.trim()}
          onPress={() => onRequest(reason.trim())}
        />
      </Stack>
    </Surface>
  );
}
export type RowAction = {
  id: string;
  label: string;
  disabled?: boolean;
  destructive?: boolean;
};
export function RowTools({
  actions,
  onAction,
}: {
  actions: RowAction[];
  onAction: (id: string) => void;
}) {
  return (
    <HStack wrap="wrap">
      {actions.map((action) => (
        <Button
          key={action.id}
          label={action.label}
          variant={action.destructive ? "destructive" : "outline"}
          size="sm"
          disabled={action.disabled}
          onPress={() => onAction(action.id)}
        />
      ))}
    </HStack>
  );
}
export type SwitchableTask = { id: string; title: string; detail?: string };
export function TaskSwitcher({
  tasks,
  value,
  defaultValue,
  onChange,
}: {
  tasks: SwitchableTask[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
}) {
  const [selected, setSelected] = useControlledState(
    value,
    defaultValue ?? tasks[0]?.id ?? "",
    onChange,
  );
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Switch task</Heading>
        {tasks.length ? (
          tasks.map((task) => (
            <Stack key={task.id} gap={4}>
              <Button
                label={task.title}
                variant={selected === task.id ? "primary" : "outline"}
                accessibilityState={{ selected: selected === task.id }}
                onPress={() => setSelected(task.id)}
              />
              {task.detail && <Caption>{task.detail}</Caption>}
            </Stack>
          ))
        ) : (
          <Caption>No tasks available</Caption>
        )}
      </Stack>
    </Surface>
  );
}
export function TreeViewNodeTooltip({
  title,
  description,
  path,
}: {
  title: string;
  description?: string;
  path?: string[];
}) {
  return (
    <Surface padding={12}>
      <Stack gap={4}>
        <Text>{title}</Text>
        {description && <Caption>{description}</Caption>}
        {!!path?.length && <Caption>{path.join(" / ")}</Caption>}
      </Stack>
    </Surface>
  );
}
export function TaskListItem({
  item,
  onChange,
}: {
  item: { id: string; title: string; done: boolean };
  onChange?: (id: string, done: boolean) => void;
}) {
  return (
    <Surface padding={10}>
      <HStack>
        <Box style={{ flex: 1 }}>
          <Text>{item.title}</Text>
          <Caption>{item.done ? "Completed" : "Pending"}</Caption>
        </Box>
        <Button
          label={item.done ? "Reopen" : "Complete"}
          variant="outline"
          disabled={!onChange}
          onPress={() => onChange?.(item.id, !item.done)}
        />
      </HStack>
    </Surface>
  );
}
export function CommandPalette({
  commands,
  onSelect,
  placeholder = "Search commands",
}: {
  commands: SwitchableTask[];
  onSelect: (id: string) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = React.useState("");
  const matches = commands.filter((c) =>
    (c.title + " " + (c.detail ?? ""))
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <Surface>
      <Stack>
        <TextInput
          label="Find a command"
          placeholder={placeholder}
          value={query}
          onChangeText={setQuery}
        />
        {matches.length ? (
          matches.map((c) => (
            <Button
              key={c.id}
              label={c.title}
              variant="ghost"
              contentAlign="start"
              onPress={() => onSelect(c.id)}
            />
          ))
        ) : (
          <Caption>No matching commands</Caption>
        )}
      </Stack>
    </Surface>
  );
}
export function TagInput({
  value,
  defaultValue = [],
  onChange,
  maxTags = 10,
  label = "Tags",
}: {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  maxTags?: number;
  label?: string;
}) {
  const [tags, setTags] = useControlledState(value, defaultValue, onChange);
  const [draft, setDraft] = React.useState("");
  const add = () => {
    const tag = draft.trim();
    if (
      tag &&
      tags.length < maxTags &&
      !tags.some((t) => t.toLowerCase() === tag.toLowerCase())
    ) {
      setTags([...tags, tag]);
      setDraft("");
    }
  };
  return (
    <Stack>
      <HStack wrap="wrap">
        {tags.map((tag) => (
          <Button
            key={tag}
            label={tag}
            endIcon={<Icon name="x" size={14} />}
            accessibilityLabel={"Remove " + tag}
            variant="outline"
            size="sm"
            onPress={() => setTags(tags.filter((t) => t !== tag))}
          />
        ))}
      </HStack>
      <TextInput
        label={label}
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={add}
        editable={tags.length < maxTags}
      />
      <Button
        label="Add tag"
        disabled={
          !draft.trim() ||
          tags.length >= maxTags ||
          tags.some((t) => t.toLowerCase() === draft.trim().toLowerCase())
        }
        onPress={add}
      />
      <Caption>
        {tags.length} / {maxTags} tags
      </Caption>
    </Stack>
  );
}
export function BatchActionBar({
  count,
  actions,
  onAction,
  onClear,
}: {
  count: number;
  actions: RowAction[];
  onAction: (id: string) => void;
  onClear: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <Box style={{ flex: 1 }}>
            <Text>{count} selected</Text>
          </Box>
          <Button
            label="Clear"
            variant="ghost"
            disabled={count <= 0}
            onPress={onClear}
          />
        </HStack>
        <RowTools
          actions={actions.map((a) => ({
            ...a,
            disabled: a.disabled || count <= 0,
          }))}
          onAction={onAction}
        />
      </Stack>
    </Surface>
  );
}
export function ErrorSummary({
  errors,
  onSelect,
}: {
  errors: { id: string; message: string }[];
  onSelect?: (id: string) => void;
}) {
  if (!errors.length) return null;
  return (
    <Surface>
      <Stack>
        <Heading variant="title" tone="error">
          Please correct {errors.length}{" "}
          {errors.length === 1 ? "error" : "errors"}
        </Heading>
        {errors.map((error) =>
          onSelect ? (
            <Button
              key={error.id}
              label={error.message}
              variant="outline"
              onPress={() => onSelect(error.id)}
            />
          ) : (
            <Text key={error.id} tone="error">
              {error.message}
            </Text>
          ),
        )}
      </Stack>
    </Surface>
  );
}
export function FilterBar({
  options,
  value,
  defaultValue = "all",
  onChange,
}: {
  options: { value: string; label: string }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const [selected, set] = useControlledState(value, defaultValue, onChange);
  return (
    <Stack gap={4}>
      <Caption>Filter by</Caption>
      <ToggleButtonGroup options={options} value={selected} onChange={set} />
    </Stack>
  );
}
export function AsyncState({
  status,
  message,
  progress,
  onRetry,
  children,
}: React.PropsWithChildren<{
  status: "loading" | "error" | "empty" | "ready";
  message?: string;
  progress?: number;
  onRetry?: () => void;
}>) {
  if (status === "ready") return <>{children}</>;
  if (status === "loading")
    return (
      <Surface>
        <Stack>
          <Text>{message ?? "Loading…"}</Text>
          {progress !== undefined && <LinearProgress value={progress} />}
        </Stack>
      </Surface>
    );
  return (
    <EmptyState
      title={
        message ??
        (status === "error" ? "Something went wrong" : "Nothing to display")
      }
      tone={status === "error" ? "error" : undefined}
      actionLabel={onRetry ? "Try again" : undefined}
      onAction={onRetry}
    />
  );
}
export function CopyableField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [status, setStatus] = React.useState("");
  return (
    <Surface>
      <Stack gap={8}>
        <Caption>{label}</Caption>
        <Text selectable>{value}</Text>
        <Button
          label="Copy"
          variant="outline"
          onPress={() => {
            void Clipboard.setStringAsync(value)
              .then((ok) => setStatus(ok ? "Copied" : "Unable to copy"))
              .catch(() => setStatus("Unable to copy"));
          }}
        />
        {!!status && <Caption>{status}</Caption>}
      </Stack>
    </Surface>
  );
}
