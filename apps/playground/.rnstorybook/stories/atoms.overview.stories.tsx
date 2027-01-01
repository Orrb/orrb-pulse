import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Checkbox,
  Chip,
  Counter,
  Divider,
  FavoriteButton,
  HStack,
  Icon,
  IconButton,
  Label,
  LinearProgress,
  Link,
  Loader,
  RadioGroup,
  RangeSlider,
  Slider,
  Stack,
  StatusIndicator,
  Switch,
  Text,
  TextInput,
  type AvatarProps,
  type ButtonVariant,
} from "@orrb/pulse";
import { portraitSampleUri } from "../../story-fixtures/media";

const meta = {
  title: "Atoms/Overview",
  id: "atoms-overview",
  tags: ["!autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function Row({ label, children }: React.PropsWithChildren<{ label: string }>) {
  return (
    <Stack gap={12}>
      <Label>{label}</Label>
      <HStack gap={12} wrap="wrap">
        {children}
      </HStack>
    </Stack>
  );
}
const sizes = ["xsmall", "small", "medium", "large", "xlarge"] as const;
const statuses: NonNullable<AvatarProps["status"]>[] = [
  "online",
  "away",
  "busy",
  "offline",
];
export const Avatars: Story = {
  render: () => (
    <Stack gap={24}>
      <Row label="Initials">
        {sizes.map((size) => (
          <Avatar key={size} name="Ananya Rao" size={size} />
        ))}
      </Row>
      <Row label="Photo">
        {sizes.map((size) => (
          <Avatar
            key={size}
            name="Ananya Rao"
            src={portraitSampleUri}
            imagePosition="top"
            size={size}
            verified
          />
        ))}
      </Row>
      <Row label="Presence">
        {statuses.map((status) => (
          <Avatar key={status} name="Arjun R" size="large" status={status} />
        ))}
      </Row>
      <Row label="Shapes and fallbacks">
        <Avatar name="Ravi Kumar" size="large" shape="rounded" />
        <Avatar name="Ravi Kumar" size="large" shape="square" />
        <Avatar name="" size="large" />
        <Avatar name="अनन्या राव" size="large" />
        <Avatar
          name="Meera Iyer"
          size="large"
          src="data:image/png;base64,invalid"
        />
      </Row>
      <Row label="Group">
        <AvatarGroup
          max={3}
          size={44}
          people={[
            { name: "Ananya Rao", source: { uri: portraitSampleUri } },
            { name: "Arjun R" },
            { name: "Meera Iyer" },
            { name: "Ravi Kumar" },
          ]}
        />
      </Row>
    </Stack>
  ),
};
const variants: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "outline",
  "ghost",
  "destructive",
  "link",
];
function BookRide() {
  const [progress, setProgress] = React.useState<number>();
  const [booked, setBooked] = React.useState(false);
  React.useEffect(() => {
    if (progress === undefined) return;
    const timer = setTimeout(() => {
      if (progress >= 1) {
        setProgress(undefined);
        setBooked(true);
      } else setProgress(Math.min(1, progress + 0.25));
    }, 300);
    return () => clearTimeout(timer);
  }, [progress]);
  return (
    <Button
      fullWidth
      size="lg"
      label={booked ? "Ride booked" : "Book ride"}
      startIcon={booked ? <Icon name="check" size={20} /> : undefined}
      loading={progress !== undefined}
      progress={progress}
      onPress={() => {
        setBooked(false);
        setProgress(0);
      }}
    />
  );
}
export const Buttons: Story = {
  render: () => (
    <Stack gap={24}>
      <Row label="Variants">
        {variants.map((variant) => (
          <Button
            key={variant}
            label={variant[0]!.toUpperCase() + variant.slice(1)}
            variant={variant}
          />
        ))}
      </Row>
      <Row label="Sizes">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
          <Button key={size} label="Book" size={size} />
        ))}
      </Row>
      <Row label="Icons and states">
        <Button label="Search" startIcon={<Icon name="search" size={18} />} />
        <Button label="Saving" loading />
        <Button label="Disabled" disabled />
        <IconButton
          label="Share"
          variant="outline"
          icon={<Icon name="share" size={20} />}
        />
      </Row>
      <Stack gap={12}>
        <Label>Asynchronous action</Label>
        <BookRide />
      </Stack>
    </Stack>
  ),
};
function Form() {
  const [note, setNote] = React.useState("Cyber Towers");
  const [plan, setPlan] = React.useState("morning");
  const [remind, setRemind] = React.useState(true);
  const [share, setShare] = React.useState(true);
  const [detour, setDetour] = React.useState(4);
  const [fare, setFare] = React.useState<[number, number]>([80, 220]);
  const [seats, setSeats] = React.useState(2);
  return (
    <Stack gap={20}>
      <TextInput
        label="Pickup location"
        required
        value={note}
        onChangeText={setNote}
        helper="Choose a safe place to wait"
        maxLength={40}
        showCount
        error={note ? undefined : "Enter a pickup location"}
        leading={<Icon name="map-pin" size={20} muted />}
      />
      <TextInput label="Booking reference" value="ORRB-1024" readOnly />
      <RadioGroup
        value={plan}
        onChange={setPlan}
        options={[
          { label: "Morning commute", value: "morning" },
          { label: "Evening commute", value: "evening" },
        ]}
      />
      <Divider />
      <Checkbox
        label="Share ride updates"
        checked={share}
        onChange={setShare}
      />
      <Switch label="Ride reminders" checked={remind} onChange={setRemind} />
      <Divider />
      <Slider
        label="Detour distance"
        value={detour}
        max={10}
        formatValue={(v) => v + " km"}
        onChange={setDetour}
      />
      <RangeSlider
        label="Fare per seat"
        value={fare}
        max={400}
        step={10}
        formatValue={(v) => "₹" + v}
        onChange={setFare}
      />
      <HStack justify="space-between">
        <Label>Seats</Label>
        <Counter
          label="Seats"
          value={seats}
          min={1}
          max={4}
          onChange={setSeats}
        />
      </HStack>
    </Stack>
  );
}
export const FormControls: Story = { render: () => <Form /> };
function Filters() {
  const [active, setActive] = React.useState(["verified"]);
  const [saved, setSaved] = React.useState(true);
  return (
    <Stack gap={24}>
      <Row label="Chips">
        {["verified", "women only", "air conditioned"].map((name) => (
          <Chip
            key={name}
            label={name[0]!.toUpperCase() + name.slice(1)}
            selected={active.includes(name)}
            onPress={() =>
              setActive((v) =>
                v.includes(name) ? v.filter((x) => x !== name) : [...v, name],
              )
            }
          />
        ))}
        <Chip label="Gachibowli" size="small" onRemove={() => undefined} />
      </Row>
      <Row label="Badges">
        {(["neutral", "success", "warning", "error", "info"] as const).map(
          (tone) => (
            <Badge
              key={tone}
              tone={tone}
              label={tone[0]!.toUpperCase() + tone.slice(1)}
            />
          ),
        )}
        <Badge variant="standard" tone="info" badgeContent={126} />
        <Badge variant="dot" tone="success" />
      </Row>
      <Row label="Status">
        <StatusIndicator label="Driver arriving" tone="success" />
        <Loader label="Finding rides" />
        <FavoriteButton
          label="Save ride"
          selected={saved}
          onSelectedChange={setSaved}
        />
      </Row>
      <Stack gap={12}>
        <Label>Progress</Label>
        <LinearProgress value={64} />
        <LinearProgress value={100} tone="success" size="small" />
      </Stack>
      <Text>
        Free cancellation until 8:00 AM.{" "}
        <Link onPress={() => undefined}>View policy</Link>
      </Text>
    </Stack>
  );
}
export const StatusAndLabels: Story = { render: () => <Filters /> };
