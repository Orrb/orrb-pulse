import React from "react";
import { ScrollView } from "react-native";
import { useControlledState } from "../theme";
import { MotionCollapse } from "../motion";
import {
  Box,
  Stack,
  HStack,
  Surface,
  Label,
  Caption,
  Text,
  Heading,
  Divider,
} from "./foundations";
import { Button, IconButton, HoldToConfirmButton } from "./actions";
import { Icon } from "./icons";
import {
  Checkbox,
  RadioButton,
  SearchInput,
  TextInput,
  type Option,
} from "./inputs";
import { BottomSheet, Select } from "./overlays";
import { Badge, EmptyState, AvatarGroup } from "./display";
import { ExpandCollapse, InlineEdit } from "./reference-controls";

export type TreeNode = {
  id: string;
  label: string;
  description?: string;
  secondaryLabel?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  children?: TreeNode[];
};
export function TreeView({
  items,
  expandedItems,
  defaultExpandedItems = [],
  selectedItems,
  defaultSelectedItems = [],
  multiSelect = false,
  checkBox,
  radioButton,
  editableItemId,
  callbackSaveEdit,
  callbackCancelEdit,
  endAdornment,
  actions,
  handleClickNode,
  inlineEditHelperText,
  inlineEditPlaceholder,
  searchable = true,
  onExpandedItemsChange,
  onSelectedItemsChange,
  onSelect,
  onAdd,
}: {
  items: TreeNode[];
  expandedItems?: string[];
  defaultExpandedItems?: string[];
  selectedItems?: string[];
  defaultSelectedItems?: string[];
  multiSelect?: boolean;
  checkBox?: boolean;
  radioButton?: boolean;
  editableItemId?: string;
  callbackSaveEdit?: (id: string, value: string) => void;
  callbackCancelEdit?: (id: string) => void;
  endAdornment?: (node: TreeNode) => React.ReactNode;
  actions?: (node: TreeNode) => React.ReactNode;
  handleClickNode?: (id: string) => void;
  inlineEditHelperText?: string;
  inlineEditPlaceholder?: string;
  searchable?: boolean;
  onExpandedItemsChange?: (ids: string[]) => void;
  onSelectedItemsChange?: (ids: string[]) => void;
  onSelect?: (node: TreeNode) => void;
  onAdd?: (parent: TreeNode) => void;
}) {
  const [expanded, setExpanded] = useControlledState(
    expandedItems,
    defaultExpandedItems,
    onExpandedItemsChange,
  );
  const [selected, setSelected] = useControlledState(
    selectedItems,
    defaultSelectedItems,
    onSelectedItemsChange,
  );
  const [query, setQuery] = React.useState("");
  const matches = (node: TreeNode): boolean =>
    !query ||
    node.label.toLowerCase().includes(query.toLowerCase()) ||
    !!node.children?.some(matches);
  const multi = checkBox ?? multiSelect;
  const Choice = radioButton && !multi ? RadioButton : Checkbox;
  const choose = (node: TreeNode) => {
    setSelected(
      multi
        ? selected.includes(node.id)
          ? selected.filter((x) => x !== node.id)
          : [...selected, node.id]
        : [node.id],
    );
    onSelect?.(node);
    handleClickNode?.(node.id);
  };
  const render = (nodes: TreeNode[], depth = 0) =>
    nodes.filter(matches).map((node) => {
      const open = expanded.includes(node.id) || !!query;
      return (
        <Stack key={node.id} gap={2} style={{ paddingLeft: depth ? 24 : 0 }}>
          <HStack gap={4}>
            {!!node.children?.length && (
              <IconButton
                label={(open ? "Collapse " : "Expand ") + node.label}
                icon={
                  <Icon
                    name={open ? "chevron-down" : "chevron-right"}
                    size={18}
                    mirror="auto"
                  />
                }
                accessibilityState={{ expanded: open }}
                onPress={() =>
                  setExpanded(
                    expanded.includes(node.id)
                      ? expanded.filter((x) => x !== node.id)
                      : [...expanded, node.id],
                  )
                }
              />
            )}
            {node.icon}
            <Box style={{ flex: 1 }}>
              {editableItemId === node.id ? (
                <InlineEdit
                  value={node.label}
                  isEditing
                  helperText={inlineEditHelperText}
                  placeholder={inlineEditPlaceholder}
                  onSave={(v) => callbackSaveEdit?.(node.id, v)}
                  onCancel={() => callbackCancelEdit?.(node.id)}
                />
              ) : multi || radioButton ? (
                <Choice
                  label={node.label}
                  checked={selected.includes(node.id)}
                  disabled={node.disabled}
                  description={node.description ?? node.secondaryLabel}
                  onChange={() => choose(node)}
                />
              ) : (
                <Button
                  label={node.label}
                  contentAlign="start"
                  variant={selected.includes(node.id) ? "secondary" : "ghost"}
                  disabled={node.disabled}
                  onPress={() => choose(node)}
                  accessibilityState={{ selected: selected.includes(node.id) }}
                />
              )}
            </Box>
            {endAdornment?.(node)}
            {actions?.(node)}
            {onAdd && (
              <IconButton
                label={"Add below " + node.label}
                icon={<Icon name="plus" size={18} />}
                onPress={() => onAdd(node)}
              />
            )}
          </HStack>
          {!!node.children?.length && (
            <MotionCollapse open={open}>
              {render(node.children, depth + 1)}
            </MotionCollapse>
          )}
        </Stack>
      );
    });
  return (
    <Surface padding={10}>
      <Stack gap={8}>
        {searchable && (
          <SearchInput
            label="Find item"
            value={query}
            onChangeText={setQuery}
          />
        )}
        {render(items)}
        {!items.some(matches) && <Caption>No matching items</Caption>}
      </Stack>
    </Surface>
  );
}
export function TransferList({
  options,
  value,
  defaultValue = [],
  onChange,
  availableLabel = "Available",
  selectedLabel = "Selected",
  searchable = true,
}: {
  options: Option[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  availableLabel?: string;
  selectedLabel?: string;
  searchable?: boolean;
}) {
  const [selected, set] = useControlledState(value, defaultValue, onChange);
  const [checked, setChecked] = React.useState<string[]>([]);
  const [query, setQuery] = React.useState("");
  const visible = options.filter((o) =>
    o.label.toLowerCase().includes(query.toLowerCase()),
  );
  const toggle = (v: string) =>
    setChecked((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v],
    );
  const move = (into: boolean) => {
    const ids = checked.filter(
      (id) =>
        options.some((o) => o.value === id && !o.disabled) &&
        selected.includes(id) !== into,
    );
    set(
      into
        ? [...new Set([...selected, ...ids])]
        : selected.filter((id) => !ids.includes(id)),
    );
    setChecked([]);
  };
  const list = (chosen: boolean) => (
    <Surface padding={10}>
      <Stack gap={4}>
        <Label>
          {chosen ? selectedLabel : availableLabel} ·{" "}
          {options.filter((o) => selected.includes(o.value) === chosen).length}
        </Label>
        {visible
          .filter((o) => selected.includes(o.value) === chosen)
          .map((o) => (
            <Checkbox
              key={o.value}
              label={o.label}
              disabled={o.disabled}
              checked={checked.includes(o.value)}
              onChange={() => toggle(o.value)}
            />
          ))}
        {!visible.some((o) => selected.includes(o.value) === chosen) && (
          <Caption>No items</Caption>
        )}
      </Stack>
    </Surface>
  );
  return (
    <Stack>
      {searchable && (
        <SearchInput
          label="Find option"
          value={query}
          onChangeText={setQuery}
        />
      )}
      {list(false)}
      <HStack justify="center">
        <Button
          label="Add ↓"
          disabled={!checked.some((v) => !selected.includes(v))}
          onPress={() => move(true)}
        />
        <Button
          label="Remove ↑"
          variant="outline"
          disabled={!checked.some((v) => selected.includes(v))}
          onPress={() => move(false)}
        />
      </HStack>
      {list(true)}
    </Stack>
  );
}
export function Pagination({
  page,
  defaultPage = 1,
  totalCount,
  pageSize = 10,
  onChange,
}: {
  page?: number;
  defaultPage?: number;
  totalCount: number;
  pageSize?: number;
  onChange?: (page: number) => void;
}) {
  const [current, set] = useControlledState(page, defaultPage, onChange);
  const pages = Math.max(
    1,
    Math.ceil(
      Math.max(0, Number.isFinite(totalCount) ? totalCount : 0) /
        Math.max(1, Number.isFinite(pageSize) ? pageSize : 1),
    ),
  );
  const safe = Math.min(
    pages,
    Math.max(1, Number.isFinite(current) ? Math.floor(current) : 1),
  );
  return (
    <HStack justify="space-between">
      <Button
        label="Previous"
        variant="outline"
        disabled={safe === 1}
        onPress={() => set(safe - 1)}
      />
      <Caption accessibilityLiveRegion="polite">
        {safe} / {pages}
      </Caption>
      <Button
        label="Next"
        variant="outline"
        disabled={safe === pages}
        onPress={() => set(safe + 1)}
      />
    </HStack>
  );
}
export type GridValue = string | number | boolean | null;
export type GridRow = { id: string; [key: string]: GridValue };
export type GridColumn = {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: GridValue, row: GridRow) => React.ReactNode;
};
export function DataGridToolbar({
  query = "",
  onSearch,
  onExport,
  onAdd,
  sortOptions = [],
  sortBy = "",
  onSort,
}: {
  query?: string;
  onSearch?: (value: string) => void;
  onExport?: () => void;
  onAdd?: () => void;
  sortOptions?: Option[];
  sortBy?: string;
  onSort?: (value: string) => void;
}) {
  return (
    <Stack gap={8}>
      {onSearch && (
        <SearchInput
          label="Search records"
          value={query}
          onChangeText={onSearch}
        />
      )}
      {onSort && sortOptions.length > 0 && (
        <Select
          label="Sort by"
          options={sortOptions}
          value={sortBy}
          onChange={onSort}
        />
      )}
      {(onExport || onAdd) && (
        <HStack>
          {onAdd && <Button label="Add record" onPress={onAdd} />}
          {onExport && (
            <Button label="Export" variant="outline" onPress={onExport} />
          )}
        </HStack>
      )}
    </Stack>
  );
}
export function DataGrid({
  columns,
  rows,
  searchable = true,
  sortable = true,
  pageSize = 10,
  selectedIds,
  defaultSelectedIds = [],
  onSelectionChange,
  onRowPress,
  onExport,
  onAdd,
  emptyMessage = "No records found",
}: {
  columns: GridColumn[];
  rows: GridRow[];
  searchable?: boolean;
  sortable?: boolean;
  pageSize?: number;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onRowPress?: (row: GridRow) => void;
  onExport?: (rows: GridRow[]) => void;
  onAdd?: () => void;
  emptyMessage?: string;
}) {
  const [query, setQuery] = React.useState("");
  const [sort, setSort] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [selected, setSelected] = useControlledState(
    selectedIds,
    defaultSelectedIds,
    onSelectionChange,
  );
  const filtered = React.useMemo(() => {
    const q = query.toLowerCase();
    const result = rows.filter((row) =>
      columns.some((c) =>
        String(row[c.key] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
    if (sort) {
      const descending = sort.endsWith(":desc");
      const key = sort.replace(/:(asc|desc)$/, "");
      result.sort((a, b) => {
        const av = a[key],
          bv = b[key];
        const cmp =
          typeof av === "number" && typeof bv === "number"
            ? av - bv
            : String(av ?? "").localeCompare(String(bv ?? ""), undefined, {
                numeric: true,
              });
        return descending ? -cmp : cmp;
      });
    }
    return result;
  }, [rows, columns, query, sort]);
  const size = Number.isFinite(pageSize)
    ? Math.max(1, Math.floor(pageSize))
    : 10;
  const safe = Math.max(
    1,
    Math.min(page, Math.max(1, Math.ceil(filtered.length / size))),
  );
  const visible = filtered.slice((safe - 1) * size, safe * size);
  return (
    <Stack>
      <DataGridToolbar
        query={query}
        onSearch={
          searchable
            ? (q) => {
                setQuery(q);
                setPage(1);
              }
            : undefined
        }
        onSort={
          sortable
            ? (v) => {
                setSort(v);
                setPage(1);
              }
            : undefined
        }
        sortBy={sort}
        sortOptions={[
          { label: "Original order", value: "" },
          ...columns
            .filter((c) => c.sortable !== false)
            .flatMap((c) => [
              { label: c.label + " ↑", value: c.key + ":asc" },
              { label: c.label + " ↓", value: c.key + ":desc" },
            ]),
        ]}
        onAdd={onAdd}
        onExport={onExport ? () => onExport(filtered) : undefined}
      />
      {visible.map((row) => (
        <Surface key={row.id} padding={12}>
          <Stack gap={8}>
            {onSelectionChange && (
              <Checkbox
                label={
                  "Select " + String(row[columns[0]?.key ?? "id"] ?? row.id)
                }
                checked={selected.includes(row.id)}
                onChange={(v) =>
                  setSelected(
                    v
                      ? [...selected, row.id]
                      : selected.filter((x) => x !== row.id),
                  )
                }
              />
            )}
            {columns.map((c, i) => (
              <HStack key={c.key} align="flex-start" justify="space-between">
                <Caption>{c.label}</Caption>
                <Box style={{ flex: 1, alignItems: "flex-end" }}>
                  {c.render ? (
                    c.render(row[c.key] ?? null, row)
                  ) : (
                    <Text weight={i === 0 ? "600" : "400"}>
                      {String(row[c.key] ?? "—")}
                    </Text>
                  )}
                </Box>
              </HStack>
            ))}
            {onRowPress && (
              <Button
                label="View record"
                variant="outline"
                onPress={() => onRowPress(row)}
              />
            )}
          </Stack>
        </Surface>
      ))}
      {!visible.length && <EmptyState title={emptyMessage} />}
      {filtered.length > size && (
        <Pagination
          page={safe}
          totalCount={filtered.length}
          pageSize={size}
          onChange={setPage}
        />
      )}
    </Stack>
  );
}
export const MRTGrid = DataGrid;
export const Table = DataGrid;
export const DataGridWidget = DataGrid;
export function CustomRowExpandByCell({
  label,
  children,
  defaultOpen = false,
}: React.PropsWithChildren<{ label: string; defaultOpen?: boolean }>) {
  return (
    <ExpandCollapse label={label} defaultOpen={defaultOpen}>
      {children}
    </ExpandCollapse>
  );
}
export function SelectWithDataGrid({
  label = "Select records",
  columns,
  rows,
  value,
  onChange,
  multiple = true,
}: {
  label?: string;
  columns: GridColumn[];
  rows: GridRow[];
  value: string[];
  onChange: (ids: string[]) => void;
  multiple?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  return (
    <Stack>
      <Button
        label={label + (value.length ? " · " + value.length : "")}
        variant="outline"
        onPress={() => setOpen(true)}
      />
      <BottomSheet open={open} title={label} onClose={() => setOpen(false)}>
        <DataGrid
          columns={columns}
          rows={rows}
          selectedIds={value}
          onSelectionChange={(ids) => onChange(multiple ? ids : ids.slice(-1))}
        />
        <Button label="Done" onPress={() => setOpen(false)} />
      </BottomSheet>
    </Stack>
  );
}
export type CrudOption = {
  label: string;
  isDefault?: boolean;
  disabled?: boolean;
} & ({ value: string; id?: string } | { id: string; value?: string });
export function SelectWithCRUD({
  label = "Select item",
  options,
  value,
  onChange,
  onAddNew,
  onEdit,
  onDelete,
  disabled = false,
}: {
  label?: string;
  options: CrudOption[];
  value: string;
  onChange: (value: string) => void;
  onAddNew?: (label: string) => void;
  onEdit?: (option: CrudOption) => void;
  onDelete?: (option: CrudOption) => void;
  disabled?: boolean;
}) {
  const [action, setAction] = React.useState<"add" | "edit" | "delete" | null>(
    null,
  );
  const [draft, setDraft] = React.useState("");
  const normalized = options.map((o) => ({
    ...o,
    value: o.value ?? o.id ?? "",
  }));
  const selected = normalized.find((o) => o.value === value);
  const close = () => setAction(null);
  const save = () => {
    const text = draft.trim();
    if (action === "add" && text) onAddNew?.(text);
    if (action === "edit" && selected && text)
      onEdit?.({ ...selected, label: text });
    if (action === "delete" && selected) onDelete?.(selected);
    close();
  };
  return (
    <Stack>
      <Select
        label={label}
        options={normalized}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
      <HStack style={{ flexWrap: "wrap" }}>
        {onAddNew && (
          <Button
            label="Add"
            variant="outline"
            disabled={disabled}
            onPress={() => {
              setDraft("");
              setAction("add");
            }}
          />
        )}
        {onEdit && (
          <Button
            label="Edit"
            variant="outline"
            disabled={disabled || !selected}
            onPress={() => {
              setDraft(selected?.label ?? "");
              setAction("edit");
            }}
          />
        )}
        {onDelete && (
          <Button
            label="Delete"
            variant="ghost"
            disabled={disabled || !selected || selected.isDefault}
            onPress={() => setAction("delete")}
          />
        )}
      </HStack>
      <BottomSheet
        title={
          action === "delete"
            ? "Delete item"
            : action === "edit"
              ? "Edit item"
              : "Add item"
        }
        open={action !== null}
        onClose={close}
      >
        {action === "delete" ? (
          <Text>Delete {selected?.label}? This action cannot be undone.</Text>
        ) : (
          <TextInput label="Item name" value={draft} onChangeText={setDraft} />
        )}
        {action === "delete" ? (
          <HoldToConfirmButton
            label="Hold to delete"
            destructive
            onPress={save}
          />
        ) : (
          <Button label="Save" disabled={!draft.trim()} onPress={save} />
        )}
        <Button label="Cancel" variant="ghost" onPress={close} />
      </BottomSheet>
    </Stack>
  );
}
export type StatusFilterItem = { id: string; label: string; count?: number };
export function StatusFilterBar({
  items,
  activeStatus,
  defaultStatus = "all",
  onStatusChange,
  showTotal = true,
  totalCount,
  totalLabel = "All",
}: {
  items: StatusFilterItem[];
  activeStatus?: string;
  defaultStatus?: string;
  onStatusChange?: (id: string) => void;
  showTotal?: boolean;
  totalCount?: number;
  totalLabel?: string;
}) {
  const [active, set] = useControlledState(
    activeStatus,
    defaultStatus,
    onStatusChange,
  );
  const filters = showTotal
    ? [
        {
          id: "all",
          label: totalLabel,
          count:
            totalCount ?? items.reduce((sum, x) => sum + (x.count ?? 0), 0),
        },
        ...items,
      ]
    : items;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <HStack gap={6}>
        {filters.map((item) => (
          <Button
            key={item.id}
            label={
              item.label + (item.count === undefined ? "" : " · " + item.count)
            }
            variant={active === item.id ? "primary" : "outline"}
            accessibilityState={{ selected: active === item.id }}
            onPress={() => set(item.id)}
          />
        ))}
      </HStack>
    </ScrollView>
  );
}
export function EventCard({
  title,
  description,
  date,
  status,
  avatars,
  onClick,
}: {
  title: string;
  description?: string;
  date?: string;
  status?: string;
  avatars?: React.ComponentProps<typeof AvatarGroup>["people"];
  onClick?: () => void;
}) {
  return (
    <Surface>
      <Stack gap={8}>
        <HStack justify="space-between">
          <Heading variant="title">{title}</Heading>
          {status && <Badge label={status} />}
        </HStack>
        {date && <Caption>{date}</Caption>}
        {description && <Text>{description}</Text>}
        {avatars && <AvatarGroup people={avatars} />}
        {onClick && (
          <Button label="View event" onPress={onClick} variant="outline" />
        )}
      </Stack>
    </Surface>
  );
}
export function VersionCard({
  title = "Release",
  version,
  description,
  date,
  current = false,
  onSelect,
}: {
  title?: string;
  version: string;
  description?: string;
  date?: string;
  current?: boolean;
  onSelect?: () => void;
}) {
  return (
    <Surface>
      <Stack gap={6}>
        <HStack justify="space-between">
          <Heading variant="title">
            {title} {version}
          </Heading>
          {current && <Badge label="Current" tone="success" />}
        </HStack>
        {date && <Caption>{date}</Caption>}
        {description && <Text>{description}</Text>}
        {onSelect && (
          <Button label="View changes" variant="outline" onPress={onSelect} />
        )}
      </Stack>
    </Surface>
  );
}
export function Status({
  label,
  tone = "neutral",
}: React.ComponentProps<typeof Badge>) {
  return <Badge label={label} tone={tone} />;
}
export function Footer({
  children,
  caption,
}: React.PropsWithChildren<{ caption?: string }>) {
  return (
    <Surface padding={12}>
      <Stack gap={8}>
        {children}
        {caption && <Caption>{caption}</Caption>}
      </Stack>
    </Surface>
  );
}
export function Header({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <Surface padding={12}>
      <HStack>
        <Stack style={{ flex: 1 }} gap={2}>
          <Heading>{title}</Heading>
          {subtitle && <Caption>{subtitle}</Caption>}
        </Stack>
        {action}
      </HStack>
    </Surface>
  );
}
export function SideNav({
  items,
  value,
  onChange,
}: {
  items: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Surface padding={8}>
      <Stack gap={4}>
        {items.map((i) => (
          <Button
            key={i.value}
            label={i.label}
            fullWidth
            contentAlign="start"
            disabled={i.disabled}
            variant={value === i.value ? "secondary" : "ghost"}
            accessibilityState={{ selected: value === i.value }}
            onPress={() => onChange(i.value)}
          />
        ))}
      </Stack>
    </Surface>
  );
}
export const LeftNav = SideNav;
export function FeatureIntro({
  open,
  steps,
  startAt = 0,
  onClose,
  onComplete,
}: {
  open: boolean;
  steps: { title: string; description: string; content?: React.ReactNode }[];
  startAt?: number;
  onClose: () => void;
  onComplete?: () => void;
}) {
  const [index, set] = React.useState(startAt);
  React.useEffect(() => {
    if (open) set(startAt);
  }, [open, startAt]);
  const safe = Math.max(0, Math.min(index, steps.length - 1));
  const step = steps[safe];
  return (
    <BottomSheet
      title={step?.title ?? "Introduction"}
      open={open}
      onClose={onClose}
    >
      {step && (
        <Stack>
          <Caption>
            Step {safe + 1} of {steps.length}
          </Caption>
          <Text>{step.description}</Text>
          {step.content}
          <Divider />
          <HStack justify="space-between">
            <Button
              label="Back"
              variant="outline"
              disabled={safe === 0}
              onPress={() => set(safe - 1)}
            />
            <Button
              label={safe === steps.length - 1 ? "Finish" : "Next"}
              onPress={() =>
                safe === steps.length - 1
                  ? (onComplete?.(), onClose())
                  : set(safe + 1)
              }
            />
          </HStack>
          <Button label="Skip" variant="ghost" onPress={onClose} />
        </Stack>
      )}
    </BottomSheet>
  );
}
