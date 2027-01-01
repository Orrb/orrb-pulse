import React from "react";
import {
  Avatar,
  useTheme,
  Badge,
  Button,
  Caption,
  Heading,
  HStack,
  Label,
  Stack,
  Surface,
  Text,
  TextInput,
  TextArea,
  PINInput,
  BottomSheet,
  ConfirmationDialog,
  ShareButton,
  Timeline,
  WeekdaySelector,
  CheckboxGroup,
  StatusIndicator,
  InlineAlert,
  SearchInput,
  FilterSheet,
  AttachmentCard,
  ImageGallery,
  Box,
  Icon,
  IconButton,
  MotionPressable,
  type Option,
} from "@orrb/pulse";
import { IconTile } from "./icon-tile";
import {
  verificationPresentation,
  type VerificationState,
} from "./verification";
import { maskSensitive } from "@orrb/pulse-designkit";
export function RideSearchBar({
  value,
  onChange,
  onSubmit,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
}) {
  return (
    <HStack>
      <Stack style={{ flex: 1 }}>
        <SearchInput
          placeholder="Where are you going?"
          value={value}
          onChangeText={onChange}
          onSubmitEditing={onSubmit}
        />
      </Stack>
      <Button label="Find" onPress={onSubmit} />
    </HStack>
  );
}
export const RideFilterSheet = FilterSheet;
export function RideAvailabilityIndicator({
  available,
}: {
  available: boolean;
}) {
  return (
    <StatusIndicator
      label={available ? "Ride available" : "Ride unavailable"}
      tone={available ? "success" : "warning"}
    />
  );
}
export function ChatBubble({
  message,
  sender,
  time,
  mine = false,
}: {
  message: string;
  sender?: string;
  time?: string;
  mine?: boolean;
}) {
  const { palette } = useTheme();
  return (
    <Stack align={mine ? "flex-end" : "flex-start"} gap={4}>
      {sender && !mine && <Caption>{sender}</Caption>}
      <Surface
        padding={12}
        radius={18}
        border={mine ? "none" : "subtle"}
        glass={mine ? false : undefined}
        style={{
          maxWidth: "85%",
          ...(mine
            ? { backgroundColor: palette.primary, borderBottomEndRadius: 4 }
            : { borderBottomStartRadius: 4 }),
        }}
      >
        <Text color={mine ? palette.onPrimary : palette.text}>{message}</Text>
      </Surface>
      {time && <Caption>{time}</Caption>}
    </Stack>
  );
}
export function ChatComposer({
  onSend,
  placeholder = "Write a message",
}: {
  onSend: (text: string) => void;
  placeholder?: string;
}) {
  const [value, set] = React.useState("");
  const { locale } = useTheme();
  return (
    <HStack align="flex-end">
      <Stack style={{ flex: 1 }}>
        <TextInput
          accessibilityLabel="Message"
          placeholder={placeholder}
          multiline
          style={{ maxHeight: 120 }}
          value={value}
          onChangeText={set}
        />
      </Stack>
      <IconButton
        label={locale === "hi-IN" ? "भेजें" : "Send"}
        icon={<Icon name="arrow-up" size={24} />}
        variant="primary"
        size="lg"
        style={{ borderRadius: 28 }}
        disabled={!value.trim()}
        onPress={() => {
          onSend(value.trim());
          set("");
        }}
      />
    </HStack>
  );
}
export function UnreadMessageIndicator({ count }: { count: number }) {
  return Number.isFinite(count) && count > 0 ? (
    <Badge
      label={count > 99 ? "99+" : String(Math.floor(count))}
      tone="info"
      variant="standard"
      size="small"
    />
  ) : null;
}
export function ConversationListItem({
  name,
  preview,
  unread,
  onPress,
}: {
  name: string;
  preview: string;
  unread: number;
  onPress: () => void;
}) {
  return (
    <MotionPressable
      accessibilityRole="button"
      accessibilityLabel={
        name + ", " + preview + (unread > 0 ? ", " + unread + " unread" : "")
      }
      onPress={onPress}
    >
      <Surface>
        <HStack>
          <Avatar name={name} />
          <Stack style={{ flex: 1 }} gap={2}>
            <Label>{name}</Label>
            <Caption
              numberOfLines={1}
              weight={unread > 0 ? "600" : "400"}
              muted={!(unread > 0)}
            >
              {preview}
            </Caption>
          </Stack>
          <Box>
            <UnreadMessageIndicator count={unread} />
          </Box>
          <Icon name="chevron-right" size={18} muted mirror="auto" />
        </HStack>
      </Surface>
    </MotionPressable>
  );
}
export function SystemMessage({ message }: { message: string }) {
  return <Caption style={{ textAlign: "center" }}>{message}</Caption>;
}
export function QuickMessageSelector({
  messages,
  onSelect,
}: {
  messages: string[];
  onSelect: (v: string) => void;
}) {
  return (
    <HStack style={{ flexWrap: "wrap" }}>
      {messages.map((m) => (
        <Button
          key={m}
          label={m}
          variant="outline"
          onPress={() => onSelect(m)}
        />
      ))}
    </HStack>
  );
}
export function MessageStatus({ status }: { status: string }) {
  return <Caption>{status}</Caption>;
}
export const MessageAttachment = AttachmentCard;
export function CommentCard({
  author,
  message,
  time,
}: {
  author: string;
  message: string;
  time: string;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <Avatar name={author} />
          <Stack style={{ flex: 1 }}>
            <Label>{author}</Label>
            <Caption>{time}</Caption>
          </Stack>
        </HStack>
        <Text>{message}</Text>
      </Stack>
    </Surface>
  );
}
export function MentionInput({
  value,
  onChange,
  suggestions,
}: {
  value: string;
  onChange: (v: string) => void;
  suggestions: { id: string; name: string }[];
}) {
  const match = value.match(/@([^\s]*)$/);
  return (
    <Stack>
      <TextArea label="Comment" value={value} onChangeText={onChange} />
      {match &&
        suggestions
          .filter((s) =>
            s.name.toLowerCase().includes((match[1] ?? "").toLowerCase()),
          )
          .map((s) => (
            <Button
              key={s.id}
              label={s.name}
              variant="ghost"
              contentAlign="start"
              onPress={() =>
                onChange(value.replace(/@[^\s]*$/, "@" + s.name + " "))
              }
            />
          ))}
    </Stack>
  );
}
export const RideActivityTimeline = Timeline;
export function NotificationCard({
  title,
  message,
  time,
  unread,
  onPress,
}: {
  title: string;
  message: string;
  time: string;
  unread?: boolean;
  onPress?: () => void;
}) {
  const card = (
    <Surface>
      <HStack align="flex-start">
        <IconTile name="bell" tone={unread ? "info" : undefined} size={40} />
        <Stack style={{ flex: 1 }} gap={4}>
          <HStack justify="space-between">
            <Label style={{ flex: 1 }}>{title}</Label>
            {unread && (
              <Badge
                variant="dot"
                tone="info"
                size="small"
                accessibilityLabel="Unread"
              />
            )}
          </HStack>
          <Text variant="small" muted={!unread}>
            {message}
          </Text>
          <Caption>{time}</Caption>
        </Stack>
      </HStack>
    </Surface>
  );
  return onPress ? (
    <MotionPressable
      accessibilityRole="button"
      accessibilityLabel={
        (unread ? "Unread, " : "") + [title, message, time].join(", ")
      }
      onPress={onPress}
    >
      {card}
    </MotionPressable>
  ) : (
    card
  );
}
export function NotificationGroup({
  title,
  children,
}: React.PropsWithChildren<{ title: string }>) {
  return (
    <Stack>
      <Heading variant="title">{title}</Heading>
      {children}
    </Stack>
  );
}
export function PickupPINDisplay({
  pin,
  allowReveal = false,
}: {
  pin: string;
  allowReveal?: boolean;
}) {
  const [visible, set] = React.useState(false);
  const { palette } = useTheme();
  const shown = visible && allowReveal ? pin : maskSensitive(pin);
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="shield" size={40} />
          <Stack gap={2} style={{ flex: 1 }}>
            <Label>Pickup PIN</Label>
            <Caption>Share only when you meet at pickup</Caption>
          </Stack>
        </HStack>
        <HStack
          gap={8}
          accessible
          accessibilityLabel={
            visible ? "Pickup PIN visible" : "Pickup PIN hidden"
          }
        >
          {Array.from(shown).map((digit, i) => (
            <Box
              key={i}
              style={{
                flex: 1,
                maxWidth: 60,
                height: 56,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: palette.muted,
              }}
            >
              <Heading tabular>{digit}</Heading>
            </Box>
          ))}
        </HStack>
        {allowReveal && (
          <Button
            label={visible ? "Hide PIN" : "Reveal PIN"}
            variant="outline"
            startIcon={<Icon name={visible ? "eye-off" : "eye"} size={18} />}
            onPress={() => set((v) => !v)}
          />
        )}
      </Stack>
    </Surface>
  );
}
export function PickupPINInput({
  value,
  onChange,
  length = 4,
}: {
  value: string;
  onChange: (v: string) => void;
  length?: number;
}) {
  return (
    <PINInput
      label="Pickup PIN"
      length={length}
      value={value}
      onChange={onChange}
    />
  );
}
export function ChangePickupPINSheet({
  open,
  onClose,
  onSave,
  length = 4,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (newPIN: string) => void;
  length?: number;
}) {
  const [pin, set] = React.useState("");
  React.useEffect(() => {
    if (!open) set("");
  }, [open]);
  return (
    <BottomSheet
      title="Change pickup PIN"
      open={open}
      onClose={onClose}
      footer={
        <Button
          label="Save PIN"
          disabled={pin.length !== length}
          onPress={() => {
            onSave(pin);
            set("");
          }}
        />
      }
    >
      <Stack>
        <Text>This PIN is for ride pickup only, not account sign-in.</Text>
        <PickupPINInput length={length} value={pin} onChange={set} />
      </Stack>
    </BottomSheet>
  );
}
export function EmergencyActionButton({ onPress }: { onPress: () => void }) {
  return (
    <Button
      label="Emergency assistance"
      variant="destructive"
      size="lg"
      startIcon={<Icon name="phone" size={20} />}
      onPress={onPress}
    />
  );
}
export function ShareRideSheet({
  open,
  onClose,
  message,
}: {
  open: boolean;
  onClose: () => void;
  message: string;
}) {
  return (
    <BottomSheet title="Share ride" open={open} onClose={onClose}>
      <Stack>
        <Text>Share ride details with someone you trust.</Text>
        <ShareButton message={message} />
      </Stack>
    </BottomSheet>
  );
}
export function TrustedContactCard({
  name,
  detail,
  onRemove,
}: {
  name: string;
  detail: string;
  onRemove?: () => void;
}) {
  return (
    <Surface>
      <HStack>
        <Avatar name={name} />
        <Stack style={{ flex: 1 }}>
          <Label>{name}</Label>
          <Caption>{detail}</Caption>
        </Stack>
        {onRemove && (
          <Button label="Remove" variant="ghost" onPress={onRemove} />
        )}
      </HStack>
    </Surface>
  );
}
export function ReportUserSheet({
  open,
  onClose,
  onReport,
}: {
  open: boolean;
  onClose: () => void;
  onReport: (reason: string) => void;
}) {
  const [reason, set] = React.useState("");
  return (
    <BottomSheet
      title="Report user"
      open={open}
      onClose={onClose}
      footer={
        <Button
          label="Submit report"
          disabled={!reason.trim()}
          onPress={() => onReport(reason.trim())}
        />
      }
    >
      <TextArea label="What happened?" value={reason} onChangeText={set} />
    </BottomSheet>
  );
}
export function BlockUserConfirmation({
  name,
  open,
  onClose,
  onConfirm,
}: {
  name: string;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <ConfirmationDialog
      open={open}
      onClose={onClose}
      title={"Block " + name + "?"}
      message="They will no longer be able to contact you through the app."
      destructive
      onConfirm={onConfirm}
      confirmLabel="Block user"
    />
  );
}
export function SafetyInformationCard({ message }: { message: string }) {
  return <InlineAlert title="Ride safety" message={message} tone="info" />;
}
export function VerificationStatusCard({
  verified,
  detail,
}: {
  verified: boolean;
  detail: string;
}) {
  return (
    <Surface>
      <HStack align="flex-start">
        <IconTile name="shield" tone={verified ? "success" : "warning"} />
        <Stack style={{ flex: 1 }} gap={8}>
          <Badge
            label={verified ? "Verified" : "Pending"}
            tone={verified ? "success" : "warning"}
          />
          <Text>{detail}</Text>
        </Stack>
      </HStack>
    </Surface>
  );
}
export function RideSafetyStatus({
  label,
  verified,
}: {
  label: string;
  verified: boolean;
}) {
  return (
    <StatusIndicator label={label} tone={verified ? "success" : "warning"} />
  );
}
export function RecurringRideCard({
  title,
  schedule,
  onEdit,
}: {
  title: string;
  schedule: string;
  onEdit?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="calendar" />
          <Stack gap={2} style={{ flex: 1 }}>
            <Label>{title}</Label>
            <Caption>{schedule}</Caption>
          </Stack>
        </HStack>
        {onEdit && (
          <Button label="Edit schedule" variant="outline" onPress={onEdit} />
        )}
      </Stack>
    </Surface>
  );
}
export const CommuteScheduleCard = RecurringRideCard;
export const WeeklyRideSelector = WeekdaySelector;
export const RideFrequencySelector = WeekdaySelector;
export function PrivateRideGroupCard({
  name,
  members,
  onView,
}: {
  name: string;
  members: number;
  onView: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <Badge label="Private group" />
        <Label>{name}</Label>
        <Caption>{members} members</Caption>
        <Button label="View group" onPress={onView} variant="outline" />
      </Stack>
    </Surface>
  );
}
export const GroupMemberCard = TrustedContactCard;
export type OrganizationVerificationBadgeProps = {
  name: string;
  /** Legacy callers are verified unless an explicit status or false is supplied. */
  verified?: boolean;
  status?: VerificationState;
  variant?: "stroke" | "standard";
  accessibilityLabel?: string;
};
export function OrganizationVerificationBadge({
  name,
  verified = true,
  status,
  variant = "stroke",
  accessibilityLabel,
}: OrganizationVerificationBadgeProps) {
  const { locale } = useTheme();
  const hi = locale === "hi-IN";
  const state = status ?? (verified ? "verified" : "unverified");
  const { label, tone } = verificationPresentation(state, hi);
  const organization = name.trim() || (hi ? "संगठन" : "Organization");
  return (
    <Badge
      label={
        state === "verified"
          ? organization + (hi ? " सत्यापित" : " verified")
          : organization + " · " + label
      }
      tone={tone}
      variant={variant}
      accessibilityLabel={accessibilityLabel}
    />
  );
}
export function CommutePreferenceCard({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <Surface>
      <Stack>
        <Label>Commute preferences</Label>
        <CheckboxGroup options={options} value={value} onChange={onChange} />
      </Stack>
    </Surface>
  );
}
export const VehiclePhotoGallery = ImageGallery;
export const VehicleDocumentCard = AttachmentCard;
export function ContactActionSheet({
  open,
  onClose,
  name,
  onMessage,
  onCall,
}: {
  open: boolean;
  onClose: () => void;
  name: string;
  onMessage?: () => void;
  onCall?: () => void;
}) {
  return (
    <BottomSheet title={"Contact " + name} open={open} onClose={onClose}>
      <Stack>
        {onMessage && (
          <Button
            label="Message"
            startIcon={<Icon name="message" size={18} />}
            onPress={() => {
              onClose();
              onMessage();
            }}
          />
        )}
        {onCall && (
          <Button
            label="Call"
            startIcon={<Icon name="phone" size={18} />}
            variant="outline"
            onPress={() => {
              onClose();
              onCall();
            }}
          />
        )}
      </Stack>
    </BottomSheet>
  );
}
