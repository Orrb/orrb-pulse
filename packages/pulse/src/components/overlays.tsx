import React from "react";
import {
  Modal as NativeModal,
  View,
  Animated,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  AccessibilityInfo,
  findNodeHandle,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme, useControlledState } from "../theme";
import {
  Stack,
  Surface,
  Backdrop,
  HStack,
  Heading,
  Text,
  Box,
  Label,
} from "./foundations";
import { Button, CloseButton, HoldToConfirmButton } from "./actions";
import { MotionCollapse, useMotionNumber } from "../motion";
import { primitive } from "@orrb/pulse-designkit";
import { RadioGroup, CheckboxGroup, type Option } from "./inputs";
import { Icon } from "./icons";
export type OverlayProps = React.PropsWithChildren<{
  open: boolean;
  onClose: () => void;
  title: string;
  dismissible?: boolean;
  footer?: React.ReactNode;
  fullScreen?: boolean;
}>;
export type BottomSheetProps = OverlayProps & {
  /** Maximum panel height as a fraction of the viewport (0.25–1). */
  maxHeightRatio?: number;
  maxWidth?: number;
  showHandle?: boolean;
  closeOnBackdrop?: boolean;
  animation?: "slide" | "fade" | "none";
  accessibilityLabel?: string;
  testID?: string;
  contentStyle?: StyleProp<ViewStyle>;
};
function DialogBase({
  open,
  onClose,
  title,
  children,
  dismissible = true,
  footer,
  fullScreen = false,
  sheet = false,
  maxHeightRatio = 0.92,
  maxWidth = 640,
  showHandle = true,
  closeOnBackdrop = true,
  animation,
  accessibilityLabel,
  testID,
  contentStyle,
}: BottomSheetProps & { sheet?: boolean }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const hi = t.locale === "hi-IN";
  const boundedRatio = Number.isFinite(maxHeightRatio)
    ? Math.max(0.25, Math.min(1, maxHeightRatio))
    : 0.92;
  const boundedWidth = Number.isFinite(maxWidth)
    ? Math.max(280, maxWidth)
    : 640;
  const titleRef = React.useRef<View>(null);
  const focus = () => {
    if (Platform.OS === "web") {
      titleRef.current?.focus();
      return;
    }
    const id = findNodeHandle(titleRef.current);
    if (id) AccessibilityInfo.setAccessibilityFocus(id);
  };
  return (
    <NativeModal
      transparent={!fullScreen}
      presentationStyle={fullScreen ? "fullScreen" : "overFullScreen"}
      visible={open}
      animationType={
        t.reducedMotion ? "none" : (animation ?? (sheet ? "slide" : "fade"))
      }
      onRequestClose={dismissible ? onClose : () => {}}
      onShow={focus}
    >
      <KeyboardAvoidingView
        style={{
          flex: 1,
          justifyContent: sheet ? "flex-end" : "center",
          padding: fullScreen ? 0 : sheet ? 0 : 20,
          backgroundColor: fullScreen ? t.palette.background : "transparent",
        }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {!fullScreen &&
          (dismissible && closeOnBackdrop ? (
            <Backdrop
              label={hi ? "बंद करें" : "Dismiss dialog"}
              onPress={onClose}
            />
          ) : (
            <View
              pointerEvents="none"
              aria-hidden
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                backgroundColor: t.palette.scrim,
              }}
            />
          ))}
        <Surface
          elevated
          glass={fullScreen ? false : undefined}
          padding={0}
          radius={fullScreen ? 0 : 24}
          style={{
            maxHeight: fullScreen
              ? "100%"
              : sheet
                ? Math.max(0, (height - insets.top) * boundedRatio)
                : "92%",
            width: "100%",
            alignSelf: "center",
            maxWidth: fullScreen ? undefined : sheet ? boundedWidth : 520,
            flex: fullScreen ? 1 : undefined,
            ...(sheet && !fullScreen
              ? { borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }
              : {}),
          }}
          accessibilityViewIsModal
          accessibilityLabel={accessibilityLabel}
          testID={testID}
        >
          <Stack
            padding={16}
            gap={16}
            style={[
              {
                flexShrink: 1,
                minHeight: 0,
                paddingBottom: Math.max(insets.bottom, 16),
                paddingTop: fullScreen ? Math.max(insets.top, 16) : 16,
              },
              contentStyle,
            ]}
          >
            {sheet && showHandle && !fullScreen && (
              <Box
                style={{
                  height: 4,
                  width: 40,
                  borderRadius: 2,
                  alignSelf: "center",
                  backgroundColor: t.palette.border,
                }}
              />
            )}
            <HStack justify="space-between">
              <View
                ref={titleRef}
                tabIndex={Platform.OS === "web" ? -1 : undefined}
                accessible
                accessibilityRole="header"
                style={{ flex: 1, minWidth: 0 }}
              >
                <Heading variant="title">{title}</Heading>
              </View>
              {dismissible && (
                <CloseButton label={hi ? "बंद करें" : "Close"} onPress={onClose} />
              )}
            </HStack>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              style={{ flexGrow: 0, flexShrink: 1, minHeight: 0 }}
            >
              {children}
            </ScrollView>
            {footer}
          </Stack>
        </Surface>
      </KeyboardAvoidingView>
    </NativeModal>
  );
}
export function Modal(props: OverlayProps) {
  return <DialogBase {...props} />;
}
export function BottomSheet(props: BottomSheetProps) {
  return <DialogBase {...props} sheet />;
}
export function FullScreenDialog(props: OverlayProps) {
  return <DialogBase {...props} fullScreen />;
}
export function FullScreenBottomSheet(props: OverlayProps) {
  return <DialogBase {...props} sheet fullScreen />;
}
export function ConfirmationDialog({
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  destructive = false,
  ...props
}: OverlayProps & {
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  destructive?: boolean;
}) {
  return (
    <Modal
      {...props}
      footer={
        <Stack>
          {destructive ? (
            <HoldToConfirmButton
              label={confirmLabel}
              destructive
              onPress={onConfirm}
            />
          ) : (
            <Button label={confirmLabel} onPress={onConfirm} />
          )}
          <Button label={cancelLabel} variant="ghost" onPress={props.onClose} />
        </Stack>
      }
    >
      <Text>{message}</Text>
      {props.children}
    </Modal>
  );
}
export function AlertDialog({
  message,
  acknowledge = "OK",
  ...props
}: OverlayProps & { message: string; acknowledge?: string }) {
  return (
    <Modal
      {...props}
      footer={<Button label={acknowledge} onPress={props.onClose} />}
    >
      <Text>{message}</Text>
    </Modal>
  );
}
export function ActionSheet({
  actions,
  ...props
}: Omit<OverlayProps, "children"> & {
  actions: {
    label: string;
    onPress: () => void;
    destructive?: boolean;
    disabled?: boolean;
  }[];
}) {
  return (
    <BottomSheet {...props}>
      <Stack>
        {actions.map((a) =>
          a.destructive ? (
            <HoldToConfirmButton
              key={a.label}
              label={a.label}
              disabled={a.disabled}
              destructive
              onPress={() => {
                props.onClose();
                a.onPress();
              }}
            />
          ) : (
            <Button
              key={a.label}
              label={a.label}
              disabled={a.disabled}
              variant="secondary"
              onPress={() => {
                props.onClose();
                a.onPress();
              }}
            />
          ),
        )}
      </Stack>
    </BottomSheet>
  );
}
export function SelectionSheet({
  options,
  value,
  onChange,
  ...props
}: Omit<OverlayProps, "children"> & {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <BottomSheet {...props}>
      <RadioGroup
        options={options}
        value={value}
        onChange={(v) => {
          onChange(v);
          props.onClose();
        }}
      />
    </BottomSheet>
  );
}
export function FilterSheet({
  options,
  value,
  onChange,
  ...props
}: Omit<OverlayProps, "children"> & {
  options: Option[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <BottomSheet
      {...props}
      footer={<Button label="Done" onPress={props.onClose} />}
    >
      <CheckboxGroup options={options} value={value} onChange={onChange} />
    </BottomSheet>
  );
}
/** Menus disclose their options directly below the originating button. */
function MenuFromButton({
  label,
  open,
  onToggle,
  disabled,
  variant = "outline",
  contentAlign = "between",
  maxMenuHeight = 320,
  testID,
  children,
}: React.PropsWithChildren<{
  label: string;
  open: boolean;
  onToggle: () => void;
  disabled?: boolean;
  variant?: "outline" | "ghost";
  contentAlign?: "center" | "between";
  maxMenuHeight?: number;
  testID?: string;
}>) {
  const progress = useMotionNumber(open ? 1 : 0, primitive.motion.normal);
  return (
    <Stack gap={4}>
      <Button
        label={label}
        testID={testID}
        variant={variant}
        contentAlign={contentAlign}
        size={contentAlign === "between" ? "lg" : "md"}
        disabled={disabled}
        accessibilityState={{ expanded: open }}
        onPress={onToggle}
        endIcon={
          <Animated.View
            pointerEvents="none"
            style={{
              transform: [
                {
                  rotate: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0deg", "180deg"],
                  }),
                },
              ],
            }}
          >
            <Icon name="chevron-down" muted size={18} />
          </Animated.View>
        }
      />
      <MotionCollapse open={open}>
        <Surface padding={8} radius={12}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled
            style={{
              maxHeight: Number.isFinite(maxMenuHeight)
                ? Math.max(48, Math.min(640, maxMenuHeight))
                : 320,
            }}
          >
            {children}
          </ScrollView>
        </Surface>
      </MotionCollapse>
    </Stack>
  );
}
export function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Select",
  disabled = false,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [open, set] = React.useState(false);
  return (
    <Stack gap={4}>
      <Label>{label}</Label>
      <MenuFromButton
        label={options.find((o) => o.value === value)?.label ?? placeholder}
        open={open && !disabled}
        disabled={disabled}
        onToggle={() => set((v) => !v)}
      >
        <RadioGroup
          options={options}
          value={value}
          onChange={(v) => {
            onChange(v);
            set(false);
          }}
        />
      </MenuFromButton>
    </Stack>
  );
}
export const Dropdown = Select;
export function MultiSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const [open, set] = React.useState(false);
  return (
    <Stack gap={4}>
      <Label>{label}</Label>
      <MenuFromButton
        label={value.length ? value.length + " selected" : "Select options"}
        open={open}
        onToggle={() => set((v) => !v)}
      >
        <Stack>
          <CheckboxGroup options={options} value={value} onChange={onChange} />
          <Button label="Done" onPress={() => set(false)} />
        </Stack>
      </MenuFromButton>
    </Stack>
  );
}
export type ContextMenuProps = {
  label?: string;
  actions: (React.ComponentProps<typeof ActionSheet>["actions"][number] & {
    id?: string;
    icon?: React.ReactNode;
  })[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  closeOnSelect?: boolean;
  maxMenuHeight?: number;
  testID?: string;
};
export function ContextMenu({
  label,
  actions,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  closeOnSelect = true,
  maxMenuHeight = 320,
  testID,
}: ContextMenuProps) {
  const { locale } = useTheme();
  const [open, set] = useControlledState(
    controlledOpen,
    defaultOpen,
    onOpenChange,
  );
  const shown = open && !disabled && actions.length > 0;
  const select = (action: ContextMenuProps["actions"][number]) => {
    if (disabled || action.disabled) return;
    if (closeOnSelect) set(false);
    action.onPress();
  };
  return (
    <MenuFromButton
      label={label ?? (locale === "hi-IN" ? "और विकल्प" : "More")}
      variant="ghost"
      contentAlign="center"
      open={shown}
      disabled={disabled || actions.length === 0}
      onToggle={() => set(!open)}
      maxMenuHeight={maxMenuHeight}
      testID={testID}
    >
      <Stack gap={4}>
        {actions.map((action, index) =>
          action.destructive ? (
            <HoldToConfirmButton
              key={action.id ?? index}
              destructive
              label={action.label}
              disabled={action.disabled}
              onPress={() => select(action)}
            />
          ) : (
            <Button
              key={action.id ?? index}
              label={action.label}
              variant="ghost"
              contentAlign="start"
              disabled={action.disabled}
              startIcon={action.icon}
              onPress={() => select(action)}
            />
          ),
        )}
      </Stack>
    </MenuFromButton>
  );
}
export const DropdownMenu = ContextMenu;
export const FloatingMenu = ContextMenu;
export function Tooltip({
  label,
  children,
}: React.PropsWithChildren<{ label: string }>) {
  const [open, set] = React.useState(false);
  return (
    <Stack gap={4}>
      <Button
        label={label}
        variant="ghost"
        onPress={() => set((v) => !v)}
        accessibilityState={{ expanded: open }}
      />
      {open && <Surface>{children}</Surface>}
    </Stack>
  );
}
export function SplitButton({
  label,
  onPress,
  actions,
}: {
  label: string;
  onPress: () => void;
  actions: React.ComponentProps<typeof ActionSheet>["actions"];
}) {
  return (
    <HStack>
      <Button label={label} onPress={onPress} />
      <ContextMenu label="More actions" actions={actions} />
    </HStack>
  );
}
