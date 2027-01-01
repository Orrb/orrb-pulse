import React from "react";
import {
  Avatar,
  MotionCollapse,
  useTheme,
  Badge,
  Button,
  HoldToConfirmButton,
  Caption,
  CurrencyText,
  Divider,
  HStack,
  Heading,
  NumericText,
  Icon,
  Label,
  Stack,
  Surface,
  Text,
  RatingDisplay,
  RouteSummary,
  KeyValueList,
  Counter,
  SelectionCard,
  Select,
  SegmentedControl,
  DateTimePicker,
  WeekdaySelector,
  ProgressStepper,
  Timeline,
  BottomSheet,
  TextArea,
  EmptyState,
  ProgressCard,
  StatusIndicator,
  FavoriteButton,
  Grid,
  type Tone,
  type Option,
} from "@orrb/pulse";
import {
  verificationPresentation,
  type VerificationState,
} from "./verification";
import {
  RideTimeFareHeader,
  RideDriverVehicleSummary,
  CoRiderPrivacyPanel,
  DriverReliabilityStats,
  VerifiedIdentityLedger,
  MaskedRegistrationCopy,
  RidePolicyLinks,
  type VerificationEvidence,
} from "./ride-presentation";
import { currency, distance, duration } from "@orrb/pulse-designkit";
import { IconTile } from "./icon-tile";
export type Ride = {
  id: string;
  origin: string;
  destination: string;
  departure: string;
  distanceKm: number;
  durationMinutes: number;
  seats: number;
  pricePerSeat: number;
  driver: { name: string; rating?: number; verified?: boolean };
  vehicle?: string;
  status?: string;
  matchPercent?: number;
  arrival?: string;
  pickup?: {
    walkingMeters: number;
    walkingMinutes: number;
    instructions?: string;
  };
  bookedSeats?: number;
  driverStats?: {
    completed: number;
    onTimePercent: number;
    cancellations: number;
  };
  vehicleDetails?: {
    color?: string;
    airConditioning?: boolean;
    maskedRegistration?: string;
  };
  organizationVerified?: boolean;
  baseContribution?: number;
  feePerSeat?: number;
  comfortNote?: string;
  /** Explicit consent overrides legacy opted-in comfortNote data. */
  comfortNoteOptedIn?: boolean;
  verificationEvidence?: VerificationEvidence[];
  recurring?: string;
  verificationSummary?: string;
};
export type RideCardProps = {
  ride: Ride;
  onView?: () => void;
  onRequest?: () => void;
  requestLabel?: string;
  currencyCode?: string;
  locale?: string;
  variant?: "compact" | "detailed" | "expandable" | "active";
  defaultExpanded?: boolean;
  bookingPolicy?: string;
  onBookSeats?: (seats: number, total: number) => void;
  onInspectVerification?: () => void;
  onPolicyPress?: () => void;
  seatSelectionStyle?: "counter" | "segmented";
  showBookingControls?: boolean;
  loading?: boolean;
  disabled?: boolean;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Parent owns the saved state and rolls it back if the save fails. */
  favorite?: boolean;
  onFavoriteChange?: (favorite: boolean) => void;
};
export function RouteMatchIndicator({ percent }: { percent: number }) {
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) return null;
  return (
    <Badge
      label={Math.round(percent) + "% route match"}
      tone={percent >= 80 ? "success" : "neutral"}
    />
  );
}
export type SeatAvailabilityIndicatorProps = {
  seats: number;
  bookedSeats?: number;
  capacity?: number;
  variant?: "inline" | "badge";
  lowAvailabilityThreshold?: number;
  accessibilityLabel?: string;
};
export function SeatAvailabilityIndicator({
  seats,
  bookedSeats,
  capacity,
  variant = "inline",
  lowAvailabilityThreshold = 0,
  accessibilityLabel,
}: SeatAvailabilityIndicatorProps) {
  const { locale } = useTheme();
  const hi = locale === "hi-IN";
  const valid = Number.isFinite(seats) && seats >= 0;
  const available = valid ? Math.floor(seats) : 0;
  const booked =
    typeof bookedSeats === "number" &&
    Number.isFinite(bookedSeats) &&
    bookedSeats >= 0
      ? Math.floor(bookedSeats)
      : undefined;
  const total =
    typeof capacity === "number" &&
    Number.isFinite(capacity) &&
    capacity >= available + (booked ?? 0)
      ? Math.floor(capacity)
      : undefined;
  const threshold = Number.isFinite(lowAvailabilityThreshold)
    ? Math.max(0, lowAvailabilityThreshold)
    : 0;
  const tone: Tone = !valid
    ? "neutral"
    : available <= threshold
      ? "warning"
      : "success";
  const label = !valid
    ? hi
      ? "सीट उपलब्धता अज्ञात"
      : "Seat availability unknown"
    : available === 0
      ? hi
        ? "पूरी तरह बुक"
        : "Full"
      : hi
        ? `${available} सीट उपलब्ध`
        : available + " seat" + (available === 1 ? "" : "s") + " available";
  return (
    <Stack
      gap={4}
      style={{ minWidth: 0, flexShrink: 1 }}
      accessibilityLabel={accessibilityLabel}
    >
      {variant === "badge" ? (
        <Badge label={label} tone={tone} />
      ) : (
        <StatusIndicator label={label} tone={tone} />
      )}
      {(booked !== undefined || total !== undefined) && (
        <Caption>
          {[
            booked !== undefined ? booked + (hi ? " बुक" : " booked") : "",
            total !== undefined ? total + (hi ? " कुल" : " total") : "",
          ]
            .filter(Boolean)
            .join(" · ")}
        </Caption>
      )}
    </Stack>
  );
}
export function RideOfferCard({
  ride: r,
  onView,
  onRequest,
  requestLabel,
  currencyCode = "INR",
  locale,
  variant = "compact",
  defaultExpanded = false,
  bookingPolicy,
  onBookSeats,
  onInspectVerification,
  onPolicyPress,
  seatSelectionStyle = "counter",
  showBookingControls = true,
  loading = false,
  disabled = false,
  expanded: controlledExpanded,
  onExpandedChange,
  favorite,
  onFavoriteChange,
}: RideCardProps) {
  const theme = useTheme();
  const lang = locale ?? theme.locale;
  const hi = lang.startsWith("hi");
  const [localExpanded, setExpanded] = React.useState(defaultExpanded);
  const expanded = controlledExpanded ?? localExpanded;
  const [requestedSeats, setRequestedSeats] = React.useState(1);
  React.useEffect(() => setRequestedSeats(1), [r.id]);
  const detail =
    variant === "detailed" ||
    variant === "active" ||
    (variant === "expandable" && expanded);
  const seats =
    Number.isFinite(r.seats) && r.seats >= 0 ? Math.floor(r.seats) : 0;
  const chosen = Math.min(Math.max(1, requestedSeats), Math.max(1, seats));
  const validFare = Number.isFinite(r.pricePerSeat) && r.pricePerSeat >= 0;
  const price = (n: number) => {
    try {
      return Number.isFinite(n) ? currency(n, lang, currencyCode) : "—";
    } catch {
      return "—";
    }
  };
  const base = r.baseContribution,
    fee = r.feePerSeat;
  const breakdown =
    typeof base === "number" &&
    Number.isFinite(base) &&
    base >= 0 &&
    typeof fee === "number" &&
    Number.isFinite(fee) &&
    fee >= 0;
  const total = validFare ? r.pricePerSeat * chosen : NaN;
  const active = variant === "active";
  const fareMatches =
    !breakdown || Math.abs((base! + fee!) * chosen - total) < 0.005;
  const blocked =
    disabled ||
    loading ||
    (!active &&
      (seats < 1 || !validFare || !fareMatches || price(total) === "—"));
  const policy = bookingPolicy || onPolicyPress;
  return (
    <Surface padding={16} radius={20} elevated surfaceTone="surface">
      <Stack gap={16}>
        <RideTimeFareHeader
          departure={r.departure}
          arrival={r.arrival}
          minutes={r.durationMinutes}
          km={r.distanceKm}
          pricePerSeat={r.pricePerSeat}
          recurring={r.recurring}
          active={active}
          locale={lang}
          currencyCode={currencyCode}
        />
        {(r.organizationVerified ||
          r.status ||
          Number.isFinite(r.matchPercent)) && (
          <HStack style={{ flexWrap: "wrap" }} gap={8}>
            {r.organizationVerified && (
              <HStack gap={4}>
                <Icon name="shield" tone="success" size={16} />
                <Caption tone="success">
                  {hi ? "संगठन सत्यापित" : "Organization verified"}
                </Caption>
              </HStack>
            )}
            {r.status && <Caption>{r.status}</Caption>}
            {r.matchPercent !== undefined &&
              Number.isFinite(r.matchPercent) &&
              r.matchPercent >= 0 &&
              r.matchPercent <= 100 && (
                <Caption>
                  {Math.round(r.matchPercent)}%{" "}
                  {hi ? "मार्ग मिलान" : "route match"}
                </Caption>
              )}
          </HStack>
        )}
        <Divider />
        <RouteSummary
          origin={r.origin}
          destination={r.destination}
          km={r.distanceKm}
          minutes={r.durationMinutes}
          walkingMeters={r.pickup?.walkingMeters}
          walkingMinutes={r.pickup?.walkingMinutes}
          embedded
          showMetrics={false}
          locale={lang}
        />
        <Divider />
        <RideDriverVehicleSummary
          driver={r.driver}
          vehicle={r.vehicle}
          vehicleDetails={r.vehicleDetails}
          completed={r.driverStats?.completed}
          locale={lang}
        />
        {(!detail || active || onFavoriteChange) && (
          <HStack justify="space-between">
            {!detail || active ? (
              <SeatAvailabilityIndicator
                seats={r.seats}
                bookedSeats={r.bookedSeats}
              />
            ) : (
              <Stack />
            )}
            {onFavoriteChange && (
              <FavoriteButton
                selected={!!favorite}
                onSelectedChange={onFavoriteChange}
                disabled={loading || disabled}
                label={hi ? "सहेजें" : "Save ride"}
              />
            )}
          </HStack>
        )}
        {variant === "expandable" && (
          <Button
            label={
              expanded
                ? hi
                  ? "विवरण छिपाएँ"
                  : "Hide ride details"
                : hi
                  ? "यात्रा विवरण"
                  : "View ride details"
            }
            variant="ghost"
            accessibilityState={{ expanded }}
            onPress={() => {
              if (controlledExpanded === undefined) setExpanded(!expanded);
              onExpandedChange?.(!expanded);
            }}
            fullWidth
          />
        )}
        <MotionCollapse open={detail}>
          <Stack gap={12}>
            {r.pickup?.instructions && (
              <Stack gap={4}>
                <Label>{hi ? "पिकअप निर्देश" : "Pickup instructions"}</Label>
                <Caption>{r.pickup.instructions}</Caption>
              </Stack>
            )}
            {!active && (
              <CoRiderPrivacyPanel
                seats={r.seats}
                bookedSeats={r.bookedSeats}
                comfortNote={r.comfortNote}
                optedIn={r.comfortNoteOptedIn ?? !!r.comfortNote}
                locale={lang}
              />
            )}
            {r.driverStats && (
              <DriverReliabilityStats {...r.driverStats} locale={lang} />
            )}
            {(r.verificationSummary || r.verificationEvidence?.length) && (
              <VerifiedIdentityLedger
                summary={r.verificationSummary}
                evidence={r.verificationEvidence}
                onInspect={onInspectVerification}
                locale={lang}
              />
            )}
            {r.vehicleDetails?.maskedRegistration && (
              <MaskedRegistrationCopy
                registration={r.vehicleDetails.maskedRegistration}
                locale={lang}
              />
            )}
            {!active &&
              showBookingControls &&
              seats > 0 &&
              (onBookSeats || breakdown) && (
                <Stack gap={12}>
                  <Divider />
                  <PassengerSeatSelector
                    value={chosen}
                    max={seats}
                    onChange={setRequestedSeats}
                    label={hi ? "सीट चुनें" : "Select seats"}
                    variant={seatSelectionStyle}
                    disabled={loading || disabled}
                  />
                  <FareBreakdown
                    lines={
                      breakdown
                        ? [
                            {
                              label:
                                (hi ? "मूल हिस्सा" : "Base share") +
                                " · " +
                                chosen +
                                " × " +
                                price(base!),
                              amount: base! * chosen,
                            },
                            {
                              label:
                                (hi ? "शुल्क" : "Fees") +
                                " · " +
                                chosen +
                                " × " +
                                price(fee!),
                              amount: fee! * chosen,
                            },
                          ]
                        : []
                    }
                    total={total}
                    locale={lang}
                    currencyCode={currencyCode}
                    totalLabel={hi ? "कुल योगदान" : "Total contribution"}
                    showMismatch={breakdown}
                  />
                </Stack>
              )}
            {!!policy && !active && (
              <RidePolicyLinks
                policy={bookingPolicy}
                onPolicyPress={onPolicyPress}
                locale={lang}
              />
            )}
          </Stack>
        </MotionCollapse>
        {(onView || onRequest || onBookSeats) && (
          <HStack gap={8} style={{ flexWrap: "wrap" }}>
            {onView && (
              <Button
                label={hi ? "विवरण" : "Details"}
                variant="outline"
                disabled={loading}
                onPress={onView}
                style={
                  onRequest || (onBookSeats && !active)
                    ? undefined
                    : { flex: 1 }
                }
              />
            )}
            {(onRequest || (onBookSeats && !active)) && (
              <Stack style={{ flex: 1, minWidth: 140 }}>
                <Button
                  label={
                    onBookSeats && !active
                      ? (hi ? "यात्रा बुक करें · " : "Book ride · ") + price(total)
                      : (requestLabel ?? (hi ? "सीट अनुरोध" : "Request seat"))
                  }
                  loading={loading}
                  disabled={blocked}
                  onPress={() => {
                    if (blocked) return;
                    if (onBookSeats && !active) onBookSeats(chosen, total);
                    else onRequest?.();
                  }}
                  fullWidth
                />
              </Stack>
            )}
          </HStack>
        )}
      </Stack>
    </Surface>
  );
}
export function RideMatchCard(props: RideCardProps) {
  const t = useTheme();
  const hi = (props.locale ?? t.locale).startsWith("hi");
  return (
    <Stack gap={4}>
      <Caption>{hi ? "मार्ग मिलान" : "Route match"}</Caption>
      <RideOfferCard {...props} />
    </Stack>
  );
}
export function NearbyRideCard({
  pickupDistanceKm,
  ...props
}: RideCardProps & { pickupDistanceKm?: number }) {
  const theme = useTheme();
  const hi = (props.locale ?? theme.locale).startsWith("hi");
  return (
    <Stack gap={4}>
      {pickupDistanceKm !== undefined &&
        Number.isFinite(pickupDistanceKm) &&
        pickupDistanceKm >= 0 && (
          <Caption>
            {distance(pickupDistanceKm, theme.locale)}{" "}
            {hi ? "पिकअप से" : "from pickup"}
          </Caption>
        )}
      <RideOfferCard {...props} />
    </Stack>
  );
}
export function RecommendedRideCard({
  reason,
  ...props
}: RideCardProps & { reason?: string }) {
  const theme = useTheme();
  const hi = (props.locale ?? theme.locale).startsWith("hi");
  return (
    <Stack gap={4}>
      <Caption>
        {reason ??
          (hi ? "आपके मार्ग के लिए अनुशंसित" : "Recommended for your route")}
      </Caption>
      <RideOfferCard {...props} />
    </Stack>
  );
}
export function UpcomingRideCard(props: RideCardProps) {
  const theme = useTheme();
  const hi = (props.locale ?? theme.locale).startsWith("hi");
  return (
    <RideOfferCard
      {...props}
      requestLabel={
        props.requestLabel ?? (hi ? "यात्रा प्रबंधित करें" : "Manage ride")
      }
    />
  );
}
export function RideRequestCard({
  name,
  origin,
  destination,
  departure,
  seats,
  onAccept,
  onDecline,
}: {
  name: string;
  origin: string;
  destination: string;
  departure: string;
  seats: number;
  onAccept?: () => void;
  onDecline?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <Avatar name={name} />
          <Stack style={{ flex: 1 }} gap={4}>
            <Label>{name}</Label>
            <Caption>
              {departure} · {seats} seat{seats !== 1 ? "s" : ""}
            </Caption>
          </Stack>
          <Badge label="Requested" tone="info" />
        </HStack>
        <RouteSummary
          origin={origin}
          destination={destination}
          km={0}
          minutes={0}
          embedded
          showMetrics={false}
        />
        {(onDecline || onAccept) && (
          <HStack>
            {onDecline && (
              <Button
                label="Decline"
                variant="outline"
                onPress={onDecline}
                style={{ flex: 1 }}
              />
            )}
            {onAccept && (
              <Button label="Accept" onPress={onAccept} style={{ flex: 1 }} />
            )}
          </HStack>
        )}
      </Stack>
    </Surface>
  );
}
export function RideSearchEmptyState({ onChange }: { onChange: () => void }) {
  const { locale } = useTheme();
  const hi = locale.startsWith("hi");
  return (
    <EmptyState
      title={hi ? "कोई मेल खाती यात्रा नहीं" : "No matching rides"}
      description={
        hi
          ? "आस-पास का पिकअप या अलग समय आज़माएँ।"
          : "Try a nearby pickup or a different departure time."
      }
      actionLabel={hi ? "खोज बदलें" : "Change search"}
      onAction={onChange}
    />
  );
}
export function RouteComparisonCard({
  routes,
  value,
  onChange,
}: {
  routes: {
    id: string;
    origin: string;
    destination: string;
    km: number;
    minutes: number;
  }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <Stack>
      {routes.map((r) => (
        <SelectionCard
          key={r.id}
          title={r.origin + " → " + r.destination}
          description={distance(r.km) + " · " + duration(r.minutes)}
          selected={r.id === value}
          onPress={() => onChange(r.id)}
        />
      ))}
    </Stack>
  );
}
export function RouteSelectionCard(
  props: React.ComponentProps<typeof RouteComparisonCard> & { title?: string },
) {
  const { locale } = useTheme();
  const hi = locale.startsWith("hi");
  return (
    <Surface>
      <Stack>
        <Heading variant="title">
          {props.title ?? (hi ? "अपना मार्ग चुनें" : "Select your route")}
        </Heading>
        <RouteComparisonCard {...props} />
      </Stack>
    </Surface>
  );
}
export function PickupPointCard({
  label,
  address,
  onPress,
}: {
  label: string;
  address: string;
  onPress?: () => void;
}) {
  const { locale } = useTheme();
  const hi = locale.startsWith("hi");
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="map-pin" tone="success" />
          <Stack gap={2} style={{ flex: 1 }}>
            <Caption tone="success">{hi ? "पिकअप" : "Pickup"}</Caption>
            <Label>{label}</Label>
            <Caption>{address}</Caption>
          </Stack>
        </HStack>
        {onPress && (
          <Button
            label={hi ? "पिकअप बदलें" : "Change pickup"}
            onPress={onPress}
            variant="outline"
          />
        )}
      </Stack>
    </Surface>
  );
}
export function DropOffPointCard({
  label,
  address,
  onPress,
}: {
  label: string;
  address: string;
  onPress?: () => void;
}) {
  const { locale } = useTheme();
  const hi = locale.startsWith("hi");
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="map-pin" />
          <Stack gap={2} style={{ flex: 1 }}>
            <Caption>{hi ? "ड्रॉप-ऑफ" : "Drop-off"}</Caption>
            <Label>{label}</Label>
            <Caption>{address}</Caption>
          </Stack>
        </HStack>
        {onPress && (
          <Button
            label={hi ? "ड्रॉप-ऑफ बदलें" : "Change drop-off"}
            onPress={onPress}
            variant="outline"
          />
        )}
      </Stack>
    </Surface>
  );
}
export function SavedRouteCard({
  origin,
  destination,
  onSelect,
}: {
  origin: string;
  destination: string;
  onSelect: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <RouteSummary
          origin={origin}
          destination={destination}
          km={0}
          minutes={0}
          embedded
          showMetrics={false}
        />
        <Button label="Use saved route" variant="outline" onPress={onSelect} />
      </Stack>
    </Surface>
  );
}
export type PassengerSeatSelectorProps = {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  label?: string;
  variant?: "counter" | "segmented";
  disabled?: boolean;
};
export function PassengerSeatSelector({
  value,
  onChange,
  max = 4,
  label,
  variant = "counter",
  disabled = false,
}: PassengerSeatSelectorProps) {
  const { locale } = useTheme();
  const hi = locale === "hi-IN";
  const count = Number.isFinite(max) ? Math.max(0, Math.floor(max)) : 0;
  const selected = count
    ? Math.min(
        count,
        Math.max(1, Number.isFinite(value) ? Math.floor(value) : 1),
      )
    : 0;
  const name = label ?? (hi ? "यात्री सीटें" : "Passenger seats");
  const change = (n: number) => {
    if (!disabled && n >= 1 && n <= count) onChange(n);
  };
  return (
    <Stack gap={8}>
      <HStack
        justify="space-between"
        align="center"
        style={{ flexWrap: "wrap" }}
      >
        <Label>{name}</Label>
        {count === 0 ? (
          <Caption>{hi ? "कोई सीट नहीं" : "No seats available"}</Caption>
        ) : disabled ? (
          <NumericText>{selected}</NumericText>
        ) : variant === "segmented" && count <= 4 ? (
          <SegmentedControl
            options={Array.from({ length: count }, (_, i) => ({
              label: String(i + 1),
              value: String(i + 1),
            }))}
            value={String(selected)}
            onChange={(v) => change(Number(v))}
            accessibilityLabel={name}
          />
        ) : (
          <Counter
            label="Seats"
            value={selected}
            onChange={change}
            min={1}
            max={count}
          />
        )}
      </HStack>
    </Stack>
  );
}
export function VehicleSelector({
  vehicles,
  value,
  onChange,
}: {
  vehicles: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Select
      label="Vehicle"
      options={vehicles}
      value={value}
      onChange={onChange}
    />
  );
}
export function RideScheduleSelector(
  props: React.ComponentProps<typeof DateTimePicker>,
) {
  return <DateTimePicker {...props} label="Departure date" />;
}
export function RidePreferenceSelector({
  options,
  value,
  onChange,
}: {
  options: Option[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <SegmentedControl options={options} value={value} onChange={onChange} />
  );
}
export const RecurringRideCalendar = WeekdaySelector;
export function RideCreationStepper({ current }: { current: number }) {
  return (
    <ProgressStepper
      steps={["Route", "Schedule", "Seats & cost", "Review"]}
      current={current}
    />
  );
}
export function RideSummaryCard({
  ride,
  locale,
  currencyCode = "INR",
  variant = "detailed",
}: {
  ride: Ride;
  locale?: string;
  currencyCode?: string;
  variant?: "compact" | "detailed" | "active";
}) {
  return (
    <RideOfferCard
      ride={ride}
      locale={locale}
      currencyCode={currencyCode}
      variant={variant}
      showBookingControls={false}
    />
  );
}
export function RideManagementCard({
  onEdit,
  onCancel,
  ...props
}: RideCardProps & { onEdit?: () => void; onCancel?: () => void }) {
  return (
    <Stack>
      <UpcomingRideCard {...props} />
      <HStack>
        {onEdit && (
          <Button
            label="Edit ride"
            variant="outline"
            onPress={onEdit}
            style={{ flex: 1 }}
          />
        )}
        {onCancel && (
          <Button
            label="Cancel ride"
            variant="destructive"
            onPress={onCancel}
            style={{ flex: 1 }}
          />
        )}
      </HStack>
    </Stack>
  );
}
export function RideStatusTracker({
  steps,
}: {
  steps: {
    id: string;
    title: string;
    detail?: string;
    time?: string;
    complete?: boolean;
  }[];
}) {
  return (
    <Surface>
      <Timeline items={steps} />
    </Surface>
  );
}
export function RideCancellationSheet({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}) {
  const [reason, set] = React.useState("");
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Cancel ride"
      footer={
        <HoldToConfirmButton
          label="Confirm cancellation"
          destructive
          onPress={() => onConfirm(reason)}
        />
      }
    >
      <Stack>
        <Text>Let your carpool members know why you’re cancelling.</Text>
        <TextArea label="Reason (optional)" value={reason} onChangeText={set} />
      </Stack>
    </BottomSheet>
  );
}
export function RideCompletionCard({
  ride,
  onRate,
}: {
  ride: Ride;
  onRate?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack justify="space-between">
          <Caption style={{ flex: 1 }}>{ride.departure}</Caption>
          <Badge label="Completed" tone="success" />
        </HStack>
        <RouteSummary
          origin={ride.origin}
          destination={ride.destination}
          km={ride.distanceKm}
          minutes={ride.durationMinutes}
          embedded
          showMetrics={false}
        />
        {onRate && (
          <Button
            label="Rate ride"
            variant="outline"
            startIcon={<Icon name="star" size={18} />}
            onPress={onRate}
          />
        )}
      </Stack>
    </Surface>
  );
}
export type ProfileProps = {
  name: string;
  rating?: number;
  verified?: boolean;
  detail?: string;
  onView?: () => void;
};
export function DriverProfileCard({
  name,
  rating,
  verified,
  detail,
  onView,
}: ProfileProps) {
  return (
    <Surface>
      <HStack>
        <Avatar size={56} name={name} />
        <Stack style={{ flex: 1 }} gap={4}>
          <Label>{name}</Label>
          {verified && <VerifiedProfileBadge />}
          {rating !== undefined && <RatingDisplay value={rating} />}
          {detail && <Caption>{detail}</Caption>}
        </Stack>
        {onView && (
          <Button label="Profile" variant="outline" onPress={onView} />
        )}
      </HStack>
    </Surface>
  );
}
export function PassengerProfileCard({
  seatsBooked,
  ...props
}: ProfileProps & { seatsBooked?: number }) {
  return (
    <Surface>
      <HStack>
        <Avatar name={props.name} />
        <Stack style={{ flex: 1 }} gap={4}>
          <Label>{props.name}</Label>
          <Caption>
            Passenger
            {seatsBooked !== undefined
              ? " · " + seatsBooked + " seat" + (seatsBooked === 1 ? "" : "s")
              : ""}
          </Caption>
          {props.verified && <VerifiedProfileBadge />}
          {props.rating !== undefined && <RatingDisplay value={props.rating} />}
          {props.detail && <Caption>{props.detail}</Caption>}
        </Stack>
        {props.onView && (
          <Button label="Profile" variant="outline" onPress={props.onView} />
        )}
      </HStack>
    </Surface>
  );
}
export function PassengerRequestCard({
  onMessage,
  ...props
}: React.ComponentProps<typeof RideRequestCard> & { onMessage?: () => void }) {
  return (
    <Stack>
      <RideRequestCard {...props} />
      {onMessage && (
        <Button
          label="Message passenger"
          variant="outline"
          onPress={onMessage}
        />
      )}
    </Stack>
  );
}
export function PassengerList({ passengers }: { passengers: ProfileProps[] }) {
  return (
    <Stack>
      {passengers.map((p, i) => (
        <PassengerProfileCard key={i} {...p} />
      ))}
    </Stack>
  );
}
export function VerifiedProfileBadge() {
  return <Badge label="Verified" tone="success" />;
}
export function UserPreferenceBadge({ label }: { label: string }) {
  return <Badge label={label} />;
}
export function DriverRatingCard({
  rating,
  count,
}: {
  rating: number;
  count?: number;
}) {
  return (
    <Surface>
      <Stack>
        <Label>Driver rating</Label>
        <RatingDisplay value={rating} count={count} />
      </Stack>
    </Surface>
  );
}
export function PassengerRatingCard({
  rating,
  count,
}: {
  rating: number;
  count?: number;
}) {
  return (
    <Surface>
      <Stack>
        <Label>Passenger rating</Label>
        <RatingDisplay value={rating} count={count} />
      </Stack>
    </Surface>
  );
}
export function DriverPassengerModeSelector({
  value,
  onChange,
}: {
  value: "driver" | "passenger";
  onChange: (v: "driver" | "passenger") => void;
}) {
  return (
    <SegmentedControl
      options={[
        { value: "passenger", label: "Find a ride" },
        { value: "driver", label: "Offer a ride" },
      ]}
      value={value}
      onChange={(v) => onChange(v === "driver" ? "driver" : "passenger")}
    />
  );
}
export type IdentityVerificationStatusProps = {
  verified?: boolean;
  /** Explicit lifecycle status takes precedence over the legacy boolean. */
  status?: VerificationState;
  label?: string;
  variant?: "stroke" | "standard";
  accessibilityLabel?: string;
};
export function IdentityVerificationStatus({
  verified = false,
  status,
  label,
  variant = "stroke",
  accessibilityLabel,
}: IdentityVerificationStatusProps) {
  const { locale } = useTheme();
  const hi = locale === "hi-IN";
  const state = status ?? (verified ? "verified" : "pending");
  const presentation = verificationPresentation(state, hi);
  const copy =
    label ??
    (state === "verified"
      ? hi
        ? "पहचान सत्यापित"
        : "Identity verified"
      : presentation.label);
  return (
    <Badge
      label={copy}
      tone={presentation.tone}
      variant={variant}
      accessibilityLabel={accessibilityLabel}
    />
  );
}
export function ProfileCompletionCard({ percent }: { percent: number }) {
  return <ProgressCard title="Profile completion" value={percent} />;
}
export function UserAvailabilityIndicator({
  available,
}: {
  available: boolean;
}) {
  return (
    <StatusIndicator
      label={available ? "Available" : "Unavailable"}
      tone={available ? "success" : "neutral"}
    />
  );
}
export function VehicleCard({
  name,
  registration,
  seats,
  verified,
  onEdit,
}: {
  name: string;
  registration: string;
  seats: number;
  verified?: boolean;
  onEdit?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="car" size={52} />
          <Stack gap={2} style={{ flex: 1 }}>
            <Heading variant="title">{name}</Heading>
            <Caption>
              {registration} · {seats} seats
            </Caption>
          </Stack>
          {verified && <Badge label="Verified" tone="success" />}
        </HStack>
        {onEdit && (
          <Button label="Edit vehicle" variant="outline" onPress={onEdit} />
        )}
      </Stack>
    </Surface>
  );
}
export function VehicleInformationCard({
  insurance,
  ...props
}: React.ComponentProps<typeof VehicleCard> & { insurance?: string }) {
  return (
    <Stack>
      <VehicleCard {...props} />
      {insurance && <Caption>Insurance · {insurance}</Caption>}
    </Stack>
  );
}
export function VehicleTypeSelector(
  props: React.ComponentProps<typeof VehicleSelector>,
) {
  return (
    <Select
      label="Vehicle type"
      options={props.vehicles}
      value={props.value}
      onChange={props.onChange}
    />
  );
}
export function VehicleVerificationStatus({ verified }: { verified: boolean }) {
  return (
    <Badge
      label={verified ? "Vehicle verified" : "Not verified"}
      tone={verified ? "success" : "warning"}
    />
  );
}
export function VehicleInsuranceCard({
  provider,
  expires,
  onEdit,
}: {
  provider?: string;
  expires?: string;
  onEdit?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="shield" />
          <Stack gap={2} style={{ flex: 1 }}>
            <Label>Vehicle insurance (optional)</Label>
            <Caption>{provider ?? "No insurance information added"}</Caption>
            {expires && <Caption>Expires {expires}</Caption>}
          </Stack>
        </HStack>
        {onEdit && (
          <Button
            label={provider ? "Edit insurance" : "Add insurance"}
            variant="outline"
            onPress={onEdit}
          />
        )}
      </Stack>
    </Surface>
  );
}
export function SeatLayout({
  seats,
  selected,
  onChange,
}: {
  seats: { id: string; available: boolean }[];
  selected: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <Grid columns={2} gap={8}>
      {seats.map((s) => (
        <SelectionCard
          key={s.id}
          title={"Seat " + s.id}
          description={s.available ? "Available" : "Unavailable"}
          selected={selected.includes(s.id)}
          disabled={!s.available}
          onPress={() => {
            if (s.available)
              onChange(
                selected.includes(s.id)
                  ? selected.filter((i) => i !== s.id)
                  : [...selected, s.id],
              );
          }}
        />
      ))}
    </Grid>
  );
}
export type FareLine = { label: string; amount: number };
export type FareBreakdownProps = {
  lines: FareLine[];
  total: number;
  locale?: string;
  currencyCode?: string;
  totalLabel?: string;
  showMismatch?: boolean;
};
export function FareBreakdown({
  lines,
  total,
  locale,
  currencyCode = "INR",
  totalLabel,
  showMismatch = false,
}: FareBreakdownProps) {
  const theme = useTheme();
  const lang = locale ?? theme.locale;
  const hi = lang.startsWith("hi");
  const mismatch =
    showMismatch &&
    (lines.some((l) => !Number.isFinite(l.amount)) ||
      !Number.isFinite(total) ||
      Math.abs(lines.reduce((n, l) => n + l.amount, 0) - total) > 0.005);
  return (
    <Surface radius={12} padding={12}>
      <Stack gap={8}>
        {lines.length > 0 && (
          <>
            <KeyValueList
              dividers={false}
              items={lines.map((l) => ({
                label: l.label,
                value: (
                  <CurrencyText
                    amount={l.amount}
                    locale={lang}
                    currencyCode={currencyCode}
                    align="right"
                  />
                ),
              }))}
            />
            <Divider />
          </>
        )}
        <HStack justify="space-between" align="flex-start">
          <Label style={{ flex: 1, minWidth: 0 }}>
            {totalLabel ?? (hi ? "कुल" : "Total")}
          </Label>
          <CurrencyText
            amount={total}
            locale={lang}
            currencyCode={currencyCode}
            variant="title"
            weight="700"
            align="right"
          />
        </HStack>
        {mismatch && (
          <Caption tone="warning">
            {hi
              ? "योग और कुल राशि मेल नहीं खाते।"
              : "Fare breakdown does not match the quoted total."}
          </Caption>
        )}
      </Stack>
    </Surface>
  );
}
export function RideCostBreakdown(
  props: React.ComponentProps<typeof FareBreakdown>,
) {
  return (
    <Stack>
      <Heading variant="title">Ride cost breakdown</Heading>
      <FareBreakdown {...props} />
    </Stack>
  );
}
export function PaymentSummary({
  status,
  method,
  ...props
}: React.ComponentProps<typeof FareBreakdown> & {
  status?: string;
  method?: string;
}) {
  return (
    <Stack>
      <HStack justify="space-between">
        <Heading variant="title">Payment summary</Heading>
        {status && <PaymentStatus status={status} />}
      </HStack>
      <FareBreakdown {...props} />
      {method && <Caption>Payment method: {method}</Caption>}
    </Stack>
  );
}
export function RideReceipt({
  receiptId,
  onShare,
  ...props
}: React.ComponentProps<typeof FareBreakdown> & {
  receiptId?: string;
  onShare?: () => void;
}) {
  return (
    <Stack>
      <Heading variant="title">Ride receipt</Heading>
      {receiptId && <Caption>Receipt {receiptId}</Caption>}
      <FareBreakdown {...props} />
      {onShare && (
        <Button label="Share receipt" onPress={onShare} variant="outline" />
      )}
    </Stack>
  );
}
export function PerSeatCost({ amount }: { amount: number }) {
  return (
    <Stack gap={2}>
      <CurrencyText amount={amount} weight="700" variant="title" />
      <Caption>per seat</Caption>
    </Stack>
  );
}
export function RideCostEstimator({
  amount,
  seats,
}: {
  amount: number;
  seats: number;
}) {
  return (
    <Surface>
      <Stack>
        <Label>Estimated cost sharing</Label>
        <PerSeatCost amount={seats > 0 ? amount / seats : 0} />
        <Caption>
          Based on the supplied estimate; actual amount may change.
        </Caption>
      </Stack>
    </Surface>
  );
}
export function CostSharingCard(
  props: React.ComponentProps<typeof RideCostEstimator>,
) {
  return (
    <Stack>
      <RideCostEstimator {...props} />
      <Caption>
        {props.seats} seat{props.seats === 1 ? "" : "s"} sharing{" "}
        {currency(props.amount)}
      </Caption>
    </Stack>
  );
}
export function ExpenseSplitCard({
  amount,
  seats,
}: React.ComponentProps<typeof RideCostEstimator>) {
  return (
    <Surface>
      <Stack>
        <Heading variant="title">Expense split</Heading>
        <KeyValueList
          items={[
            { label: "Total shared expense", value: currency(amount) },
            { label: "Participants", value: String(seats) },
            {
              label: "Each participant",
              value: seats > 0 ? currency(amount / seats) : "—",
            },
          ]}
        />
      </Stack>
    </Surface>
  );
}
export function PaymentStatus({
  status,
  tone = "neutral",
}: {
  status: string;
  tone?: Tone;
}) {
  return <Badge label={status} tone={tone} />;
}
export function PaymentMethodCard({
  label,
  detail,
  onSelect,
}: {
  label: string;
  detail: string;
  onSelect?: () => void;
}) {
  return (
    <Surface>
      <Stack>
        <HStack>
          <IconTile name="wallet" />
          <Stack gap={2} style={{ flex: 1 }}>
            <Label>{label}</Label>
            <Caption>{detail}</Caption>
          </Stack>
        </HStack>
        {onSelect && (
          <Button
            label="Select payment method"
            variant="outline"
            onPress={onSelect}
          />
        )}
      </Stack>
    </Surface>
  );
}
export function EstimatedSavingsCard({ amount }: { amount: number }) {
  return (
    <Surface>
      <HStack>
        <IconTile name="wallet" tone="success" />
        <Stack gap={2} style={{ flex: 1 }}>
          <Caption>Estimated savings</Caption>
          <CurrencyText
            amount={amount}
            tone="success"
            variant="heading"
            weight="700"
          />
        </Stack>
      </HStack>
    </Surface>
  );
}
export function RideEditSheet({
  open,
  onClose,
  ride,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  ride: Ride;
  onSave: (ride: Ride) => void;
}) {
  const [seats, setSeats] = React.useState(ride.seats);
  React.useEffect(() => {
    if (open) setSeats(ride.seats);
  }, [open, ride.seats]);
  return (
    <BottomSheet
      title="Edit ride"
      open={open}
      onClose={onClose}
      footer={
        <Button
          label="Save changes"
          onPress={() => onSave({ ...ride, seats })}
        />
      }
    >
      <Stack>
        <RideSummaryCard ride={ride} />
        <PassengerSeatSelector value={seats} onChange={setSeats} />
      </Stack>
    </BottomSheet>
  );
}
export function RideCostHistory({
  items,
}: {
  items: { id: string; route: string; date: string; amount: number }[];
}) {
  return (
    <Stack>
      {items.map((i) => (
        <Surface key={i.id}>
          <HStack>
            <Stack style={{ flex: 1 }} gap={4}>
              <Label>{i.route}</Label>
              <Caption>{i.date}</Caption>
            </Stack>
            <CurrencyText amount={i.amount} weight="600" />
          </HStack>
        </Surface>
      ))}
    </Stack>
  );
}
