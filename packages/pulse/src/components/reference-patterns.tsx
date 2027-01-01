import React from "react";
import { ScrollView } from "react-native";
import { useControlledState } from "../theme";
import { MotionCollapse } from "../motion";
import {
  Box,
  Stack,
  HStack,
  Surface,
  Caption,
  Label,
  Text,
  Heading,
  Divider,
  Grid,
} from "./foundations";
import { Button, IconButton, HoldToConfirmButton } from "./actions";
import { TextInput, SwitchWithLabel, type Option } from "./inputs";
import { BottomSheet, type OverlayProps } from "./overlays";
import { AvatarGroup, Avatar, Badge, EmptyState } from "./display";
import { BottomNavigation, Stepper, Tabs } from "./navigation";
import { DraggableItem } from "./advanced-media";
import { ReorderableList } from "./interactions";
import {
  AdaptiveMenu,
  MenuItem,
  Breadcrumbs,
  CanvasActions,
  Highlighter,
  LinearProgressWithLabel,
  type MenuOption,
} from "./reference-controls";
import {
  Header,
  Footer,
  TreeView,
  DataGrid,
  TransferList,
  StatusFilterBar,
  type GridRow,
  type GridColumn,
} from "./reference-data";
import { EvidenceUpload } from "./reference-workflows";
import { Icon } from "./icons";

export const AdornmentButton = IconButton;
export function SuggestionItem(props: React.ComponentProps<typeof MenuItem>) {
  return <MenuItem {...props} />;
}
export function SuggestionGroup({
  title,
  options,
  onSelect,
}: {
  title: string;
  options: MenuOption[];
  onSelect?: (option: MenuOption) => void;
}) {
  return (
    <Surface padding={8}>
      <Stack>
        <Label>{title}</Label>
        {options.map((o) => (
          <SuggestionItem
            key={o.value}
            {...o}
            onPress={() => {
              o.onPress?.();
              onSelect?.(o);
            }}
          />
        ))}
      </Stack>
    </Surface>
  );
}
export function AvatarSplitGroup(
  props: React.ComponentProps<typeof AvatarGroup>,
) {
  return <AvatarGroup {...props} layout="spaced" />;
}
export const DraggableListItem = DraggableItem;
export const NavigationBar = BottomNavigation;
export const HighLighter = Highlighter;
export const ProgressbarWithLabel = LinearProgressWithLabel;
export function SidePanel(props: OverlayProps) {
  return <BottomSheet {...props} />;
}
export function WorkspaceCard({
  title,
  description,
  status,
  onOpen,
  icon,
}: {
  title: string;
  description?: string;
  status?: string;
  onOpen?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <Surface>
      <Stack gap={10}>
        <HStack>
          {icon}
          <Heading variant="title" style={{ flex: 1 }}>
            {title}
          </Heading>
          {status && <Badge label={status} />}
        </HStack>
        {description && <Caption>{description}</Caption>}
        {onOpen && (
          <Button label="Open workspace" variant="outline" onPress={onOpen} />
        )}
      </Stack>
    </Surface>
  );
}
export function Section({
  title,
  description,
  action,
  children,
}: React.PropsWithChildren<{
  title: string;
  description?: string;
  action?: React.ReactNode;
}>) {
  return (
    <Stack gap={10}>
      <HStack>
        <Stack style={{ flex: 1 }} gap={3}>
          <Heading variant="title">{title}</Heading>
          {description && <Caption>{description}</Caption>}
        </Stack>
        {action}
      </HStack>
      {children}
    </Stack>
  );
}
export function BreadcrumbLegendsPanel({
  items,
  legend,
  onSelect,
}: React.ComponentProps<typeof Breadcrumbs> & {
  legend?: {
    label: string;
    tone?: React.ComponentProps<typeof Badge>["tone"];
  }[];
}) {
  return (
    <Stack>
      <Breadcrumbs items={items} onSelect={onSelect} />
      {legend && (
        <HStack style={{ flexWrap: "wrap" }}>
          {legend.map((l) => (
            <Badge key={l.label} {...l} />
          ))}
        </HStack>
      )}
    </Stack>
  );
}
export function CollapsibleToggleSidePanel({
  title,
  children,
  defaultOpen = false,
}: React.PropsWithChildren<{ title: string; defaultOpen?: boolean }>) {
  const [open, set] = React.useState(defaultOpen);
  return (
    <Surface>
      <Stack>
        <Button
          label={title}
          variant="ghost"
          contentAlign="between"
          endIcon={<Icon name={open ? "minus" : "plus"} size={18} muted />}
          accessibilityState={{ expanded: open }}
          onPress={() => set((v) => !v)}
        />
        <MotionCollapse open={open}>{children}</MotionCollapse>
      </Stack>
    </Surface>
  );
}
export function FooterActionsPanel({
  primaryLabel = "Continue",
  secondaryLabel = "Cancel",
  onPrimary,
  onSecondary,
  loading = false,
  disabled = false,
}: {
  primaryLabel?: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  loading?: boolean;
  disabled?: boolean;
}) {
  return (
    <Footer>
      <HStack align="stretch">
        {onSecondary && (
          <Box style={{ flex: 1 }}>
            <Button
              label={secondaryLabel}
              variant="outline"
              onPress={onSecondary}
              fullWidth
            />
          </Box>
        )}
        <Box style={{ flex: 1 }}>
          <Button
            label={primaryLabel}
            onPress={onPrimary}
            fullWidth
            loading={loading}
            disabled={disabled}
          />
        </Box>
      </HStack>
    </Footer>
  );
}
export function HeaderActionsPanel({
  title,
  subtitle,
  actions = [],
}: {
  title: string;
  subtitle?: string;
  actions?: { label: string; onPress: () => void }[];
}) {
  return (
    <Header
      title={title}
      subtitle={subtitle}
      action={
        <HStack style={{ flexWrap: "wrap" }}>
          {actions.map((a) => (
            <Button
              key={a.label}
              label={a.label}
              variant="outline"
              onPress={a.onPress}
            />
          ))}
        </HStack>
      }
    />
  );
}
export function PageBodyContentPanel({
  children,
  scrollable = true,
}: React.PropsWithChildren<{ scrollable?: boolean }>) {
  return scrollable ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 12, gap: 12 }}
    >
      {children}
    </ScrollView>
  ) : (
    <Stack>{children}</Stack>
  );
}
export const StatusFilterTogglePanel = StatusFilterBar;
export function StepperHeaderPanel({
  title,
  steps,
  current,
}: {
  title: string;
  steps: string[];
  current: number;
}) {
  return (
    <Surface>
      <Stack>
        <Heading variant="title">{title}</Heading>
        <Stepper steps={steps} current={current} />
      </Stack>
    </Surface>
  );
}
export function TabsStatusFilterPanel({
  tabs,
  value,
  onChange,
  filters,
  activeStatus,
  onStatusChange,
}: {
  tabs: Option[];
  value: string;
  onChange: (value: string) => void;
  filters: React.ComponentProps<typeof StatusFilterBar>["items"];
  activeStatus?: string;
  onStatusChange?: (id: string) => void;
}) {
  return (
    <Stack>
      <Tabs options={tabs} value={value} onChange={onChange} />
      <StatusFilterBar
        items={filters}
        activeStatus={activeStatus}
        onStatusChange={onStatusChange}
      />
    </Stack>
  );
}

export type FormValue = Record<string, string>;
export type NativeFormField = {
  key: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  multiline?: boolean;
  secure?: boolean;
  validate?: (value: string) => string | undefined;
};
export function FormPage({
  title,
  fields,
  values,
  defaultValues = {},
  onChange,
  onSubmit,
  onCancel,
  submitLabel = "Save",
  loading = false,
}: {
  title: string;
  fields: NativeFormField[];
  values?: FormValue;
  defaultValues?: FormValue;
  onChange?: (values: FormValue) => void;
  onSubmit?: (values: FormValue) => void | Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
  loading?: boolean;
}) {
  const [data, set] = useControlledState(values, defaultValues, onChange);
  const [touched, setTouched] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const mounted = React.useRef(false);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const invalid = (field: NativeFormField) =>
    field.required && !data[field.key]?.trim()
      ? "Required field"
      : field.validate?.(data[field.key] ?? "");
  const save = async () => {
    setTouched(true);
    if (fields.some(invalid) || busy) return;
    setBusy(true);
    setError("");
    try {
      await onSubmit?.(data);
    } catch {
      setError("Unable to save. Please try again.");
    } finally {
      if (mounted.current) setBusy(false);
    }
  };
  return (
    <Surface>
      <Stack>
        <Heading>{title}</Heading>
        {fields.map((field) => (
          <TextInput
            key={field.key}
            label={field.label + (field.required ? " *" : "")}
            placeholder={field.placeholder}
            multiline={field.multiline}
            secureTextEntry={field.secure}
            value={data[field.key] ?? ""}
            error={touched ? invalid(field) : undefined}
            onChangeText={(v) => set({ ...data, [field.key]: v })}
            editable={!busy && !loading}
          />
        ))}
        {error && <Text tone="error">{error}</Text>}
        <FooterActionsPanel
          primaryLabel={submitLabel}
          onPrimary={() => void save()}
          onSecondary={onCancel}
          loading={busy || loading}
        />
      </Stack>
    </Surface>
  );
}
export function Create(props: React.ComponentProps<typeof FormPage>) {
  return <FormPage {...props} submitLabel={props.submitLabel ?? "Create"} />;
}
export function Edit(props: React.ComponentProps<typeof FormPage>) {
  return (
    <FormPage {...props} submitLabel={props.submitLabel ?? "Save changes"} />
  );
}
export const ElectronicDataCapture = FormPage;
export function Configuration({
  title = "Preferences",
  items,
  onChange,
}: {
  title?: string;
  items: {
    id: string;
    label: string;
    description?: string;
    enabled: boolean;
    disabled?: boolean;
  }[];
  onChange: (id: string, enabled: boolean) => void;
}) {
  return (
    <Surface>
      <Stack>
        <Heading>{title}</Heading>
        {items.map((i) => (
          <Stack key={i.id} gap={3}>
            <SwitchWithLabel
              label={i.label}
              checked={i.enabled}
              disabled={i.disabled}
              onChange={(enabled) => onChange(i.id, enabled)}
            />
            {i.description && <Caption>{i.description}</Caption>}
          </Stack>
        ))}
      </Stack>
    </Surface>
  );
}
export function CRUD({
  title,
  columns,
  rows,
  onAdd,
  onEdit,
  onDelete,
}: {
  title: string;
  columns: GridColumn[];
  rows: GridRow[];
  onAdd?: (data: FormValue) => void;
  onEdit?: (row: GridRow, data: FormValue) => void;
  onDelete?: (row: GridRow) => void;
}) {
  const [selection, setSelection] = React.useState<GridRow | null>(null);
  const [action, setAction] = React.useState<"add" | "edit" | "delete" | null>(
    null,
  );
  const close = () => {
    setAction(null);
    setSelection(null);
  };
  const fields = columns
    .filter((c) => c.key !== "id")
    .map((c) => ({ key: c.key, label: c.label, required: true }));
  return (
    <Stack>
      <Header title={title} />
      <DataGrid
        columns={columns}
        rows={rows}
        onAdd={onAdd ? () => setAction("add") : undefined}
        onRowPress={
          onEdit || onDelete
            ? (row) => {
                setSelection(row);
                setAction("edit");
              }
            : undefined
        }
      />
      <BottomSheet
        open={action !== null}
        onClose={close}
        title={
          action === "delete"
            ? "Delete record"
            : action === "add"
              ? "Create record"
              : "Edit record"
        }
      >
        {action === "delete" ? (
          <Stack>
            <Text>Delete this record?</Text>
            <HoldToConfirmButton
              label="Hold to delete"
              destructive
              onPress={() => {
                if (selection) onDelete?.(selection);
                close();
              }}
            />
          </Stack>
        ) : (
          <>
            <FormPage
              key={action ?? "closed"}
              title={action === "add" ? "New record" : "Record details"}
              fields={fields}
              defaultValues={
                selection
                  ? Object.fromEntries(
                      Object.entries(selection).map(([k, v]) => [
                        k,
                        String(v ?? ""),
                      ]),
                    )
                  : {}
              }
              onSubmit={(data) => {
                if (action === "add") onAdd?.(data);
                else if (selection) onEdit?.(selection, data);
                close();
              }}
              onCancel={close}
            />
            {selection && onDelete && (
              <Button
                label="Delete record"
                variant="ghost"
                onPress={() => setAction("delete")}
              />
            )}
          </>
        )}
      </BottomSheet>
    </Stack>
  );
}
export type ChangeRecord = {
  id: string;
  label: string;
  before: string;
  after: string;
  changedBy?: string;
  changedAt?: string;
};
export function AuditTrailComparison({
  changes,
  showUnchanged = false,
}: {
  changes: ChangeRecord[];
  showUnchanged?: boolean;
}) {
  const rows = changes.filter((c) => showUnchanged || c.before !== c.after);
  return (
    <Stack>
      {rows.map((c) => (
        <Surface key={c.id}>
          <Stack gap={6}>
            <HStack justify="space-between">
              <Label>{c.label}</Label>
              {c.before !== c.after && <Badge label="Changed" tone="info" />}
            </HStack>
            <Caption>Previous</Caption>
            <Text
              style={{
                textDecorationLine:
                  c.before !== c.after ? "line-through" : "none",
              }}
            >
              {c.before || "—"}
            </Text>
            <Divider />
            <Caption>Current</Caption>
            <Text weight="600">{c.after || "—"}</Text>
            {(c.changedBy || c.changedAt) && (
              <Caption>
                {[c.changedBy, c.changedAt].filter(Boolean).join(" · ")}
              </Caption>
            )}
          </Stack>
        </Surface>
      ))}
      {!rows.length && <EmptyState title="No changes" />}
    </Stack>
  );
}
export function DataGridComparison({
  columns,
  before,
  after,
  showUnchanged = false,
}: {
  columns: GridColumn[];
  before: GridRow[];
  after: GridRow[];
  showUnchanged?: boolean;
}) {
  const ids = [...new Set([...before, ...after].map((r) => r.id))];
  const changes = ids.flatMap((id) =>
    columns.map((c) => ({
      id: id + ":" + c.key,
      label: id + " · " + c.label,
      before: String(before.find((r) => r.id === id)?.[c.key] ?? ""),
      after: String(after.find((r) => r.id === id)?.[c.key] ?? ""),
    })),
  );
  return (
    <AuditTrailComparison changes={changes} showUnchanged={showUnchanged} />
  );
}
export function Canvas({
  children,
  zoom = 100,
  onZoomChange,
  onSearch,
  onFullscreen,
}: React.PropsWithChildren<React.ComponentProps<typeof CanvasActions>>) {
  const [local, set] = useControlledState(
    onZoomChange ? zoom : undefined,
    zoom,
    onZoomChange,
  );
  return (
    <Stack>
      <CanvasActions
        zoom={local}
        onZoomChange={set}
        onSearch={onSearch}
        onFullscreen={onFullscreen}
      />
      <Surface padding={8}>
        <ScrollView horizontal>
          <Box
            style={{
              minWidth: 280,
              minHeight: 140,
              transform: [{ scale: local / 100 }],
              transformOrigin: "top left",
            }}
          >
            {children}
          </Box>
        </ScrollView>
      </Surface>
    </Stack>
  );
}
export type DashboardWidget = {
  id: string;
  title: string;
  content: React.ReactNode;
};
export function Dashboard({
  title,
  widgets,
  columns = 1,
}: {
  title: string;
  widgets: DashboardWidget[];
  columns?: number;
}) {
  return (
    <Stack>
      <Heading>{title}</Heading>
      <Grid columns={columns}>
        {widgets.map((w) => (
          <Surface key={w.id}>
            <Stack>
              <Heading variant="title">{w.title}</Heading>
              {w.content}
            </Stack>
          </Surface>
        ))}
      </Grid>
      {!widgets.length && <EmptyState title="No widgets" />}
    </Stack>
  );
}
export function FreeflowDashboard({
  title,
  widgets,
  onChange,
}: {
  title: string;
  widgets: DashboardWidget[];
  onChange: (widgets: DashboardWidget[]) => void;
}) {
  return (
    <Stack>
      <Heading>{title}</Heading>
      <ReorderableList
        items={widgets}
        onChange={onChange}
        renderItem={(w) => (
          <Stack>
            <Label>{w.title}</Label>
            {w.content}
          </Stack>
        )}
      />
    </Stack>
  );
}
export function EntityDashboard({
  title,
  description,
  details,
  children,
}: React.PropsWithChildren<{
  title: string;
  description?: string;
  details: { label: string; value: string }[];
}>) {
  return (
    <Stack>
      <Header title={title} subtitle={description} />
      <MetaData items={details} />
      {children}
    </Stack>
  );
}
export function DatahubDashboard({
  title = "Data overview",
  sources,
}: {
  title?: string;
  sources: {
    id: string;
    name: string;
    status: "connected" | "offline" | "syncing";
    records: number;
  }[];
}) {
  return (
    <Stack>
      <Heading>{title}</Heading>
      {sources.map((s) => (
        <Surface key={s.id}>
          <HStack justify="space-between">
            <Stack gap={4}>
              <Label>{s.name}</Label>
              <Caption>{s.records} records</Caption>
            </Stack>
            <Badge
              label={s.status}
              tone={
                s.status === "connected"
                  ? "success"
                  : s.status === "offline"
                    ? "error"
                    : "info"
              }
            />
          </HStack>
        </Surface>
      ))}
    </Stack>
  );
}
export const DatahubDahboard = DatahubDashboard;
export function EvidenceFlyout({
  open,
  onClose,
  ...props
}: React.ComponentProps<typeof EvidenceUpload> & {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <BottomSheet open={open} onClose={onClose} title="Evidence">
      <EvidenceUpload {...props} />
    </BottomSheet>
  );
}
export function MetaData({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <Surface>
      <Stack gap={10}>
        {items.map((i, index) => (
          <React.Fragment key={index}>
            <HStack justify="space-between">
              <Caption>{i.label}</Caption>
              <Text weight="500" style={{ flex: 1, textAlign: "right" }}>
                {i.value}
              </Text>
            </HStack>
            {index < items.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </Stack>
    </Surface>
  );
}
export const Inventory = DataGrid;
export const ListingPage = DataGrid;
export const Taxonomy = TreeView;
export const TransferTasks = TransferList;
export function PageNotFound({ onBack }: { onBack?: () => void }) {
  return (
    <EmptyState
      title="Page not found"
      description="This page may have moved or is no longer available."
      actionLabel={onBack ? "Go back" : undefined}
      onAction={onBack}
    />
  );
}
export function Profile({
  name,
  subtitle,
  details = [],
  onEdit,
  onSignOut,
}: {
  name: string;
  subtitle?: string;
  details?: React.ComponentProps<typeof MetaData>["items"];
  onEdit?: () => void;
  onSignOut?: () => void;
}) {
  return (
    <Stack>
      <Surface>
        <Stack align="center">
          <Avatar name={name} size={68} />
          <Heading>{name}</Heading>
          {subtitle && <Caption>{subtitle}</Caption>}
          {onEdit && (
            <Button label="Edit profile" variant="outline" onPress={onEdit} />
          )}
        </Stack>
      </Surface>
      <MetaData items={details} />
      {onSignOut && (
        <Button variant="outline" label="Sign out" onPress={onSignOut} />
      )}
    </Stack>
  );
}
export function RolesAndUser({
  users,
  roles,
  onChange,
}: {
  users: { id: string; name: string; role: string }[];
  roles: Option[];
  onChange: (userId: string, role: string) => void;
}) {
  return (
    <Stack>
      {users.map((u) => (
        <Surface key={u.id}>
          <Stack>
            <Label>{u.name}</Label>
            <AdaptiveMenu
              options={roles}
              value={u.role}
              onChange={(v) => onChange(u.id, String(v))}
            />
          </Stack>
        </Surface>
      ))}
    </Stack>
  );
}
export function Workflow({
  steps,
  current,
  onChange,
  children,
}: React.PropsWithChildren<{
  steps: string[];
  current: number;
  onChange: (step: number) => void;
}>) {
  const safe = Math.min(
    Math.max(0, Number.isFinite(current) ? Math.floor(current) : 0),
    Math.max(0, steps.length - 1),
  );
  return (
    <Stack>
      <StepperHeaderPanel
        title={steps[safe] ?? "Workflow"}
        steps={steps}
        current={safe}
      />
      {children}
      <HStack justify="space-between">
        <Button
          label="Back"
          variant="outline"
          disabled={safe === 0}
          onPress={() => onChange(safe - 1)}
        />
        <Button
          label="Next"
          disabled={safe >= steps.length - 1}
          onPress={() => onChange(safe + 1)}
        />
      </HStack>
    </Stack>
  );
}
export function AIFormBuilder({
  onGenerate,
  fields,
  onChange,
}: {
  onGenerate: (prompt: string) => Promise<NativeFormField[]>;
  fields: NativeFormField[];
  onChange: (fields: NativeFormField[]) => void;
}) {
  const [prompt, setPrompt] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const mounted = React.useRef(false);
  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      onChange(await onGenerate(prompt.trim()));
    } catch {
      setError("Unable to generate fields.");
    } finally {
      if (mounted.current) setBusy(false);
    }
  };
  return (
    <Stack>
      <TextInput
        label="Describe the form"
        value={prompt}
        multiline
        onChangeText={setPrompt}
      />
      <Button
        label="Generate fields"
        loading={busy}
        disabled={!prompt.trim()}
        onPress={() => void submit()}
      />
      {error && <Text tone="error">{error}</Text>}
      <FormPage title="Form preview" fields={fields} />
    </Stack>
  );
}
