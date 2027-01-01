import React from "react";
import {
  Avatar,
  Badge,
  Button,
  Caption,
  Checkbox,
  CopyButton,
  CurrencyText,
  HStack,
  Icon,
  Label,
  MotionCollapse,
  NumericText,
  Stack,
  Surface,
  useTheme,
} from "@orrb/pulse";
import type { Ride } from "./rides";
import {
  verificationPresentation,
  type VerificationState,
} from "./verification";

const finite = (n: number | undefined): n is number =>
  typeof n === "number" && Number.isFinite(n) && n >= 0;
export function RideTimeFareHeader({
  departure,
  arrival,
  minutes,
  km,
  pricePerSeat,
  recurring,
  active = false,
  locale,
  currencyCode = "INR",
}: {
  departure: string;
  arrival?: string;
  minutes?: number;
  km?: number;
  pricePerSeat: number;
  recurring?: string;
  active?: boolean;
  locale?: string;
  currencyCode?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  return (
    <HStack
      align="flex-start"
      justify="space-between"
      gap={12}
      style={{ flexWrap: "wrap" }}
    >
      <Stack gap={4} style={{ flex: 1, minWidth: 140 }}>
        <Caption>
          {active
            ? hi
              ? "यात्रा जारी"
              : "IN PROGRESS"
            : (recurring ?? (hi ? "आगामी यात्रा" : "Upcoming ride"))}
        </Caption>
        <HStack gap={6} style={{ flexWrap: "wrap" }}>
          <NumericText variant="title" weight="700">
            {departure}
          </NumericText>
          {arrival && (
            <>
              <Icon name="arrow-right" muted size={16} mirror="auto" />
              <NumericText variant="body" weight="600">
                {arrival}
              </NumericText>
            </>
          )}
        </HStack>
        <Caption>
          {[
            finite(minutes)
              ? Math.round(minutes) + (hi ? " मिनट" : " min")
              : "",
            finite(km) ? km.toFixed(1) + " km" : "",
          ]
            .filter(Boolean)
            .join(" · ")}
        </Caption>
      </Stack>
      <Stack align="flex-end" gap={2} style={{ minWidth: 0, flexShrink: 1 }}>
        <CurrencyText
          amount={finite(pricePerSeat) ? pricePerSeat : NaN}
          currencyCode={currencyCode}
          locale={locale}
          variant="title"
          weight="700"
          maximumFractionDigits={2}
          minimumFractionDigits={0}
        />
        <Caption>{hi ? "प्रति सीट" : "per seat"}</Caption>
      </Stack>
    </HStack>
  );
}
export function RideDriverVehicleSummary({
  driver,
  vehicle,
  vehicleDetails,
  completed,
  locale,
}: {
  driver: Ride["driver"];
  vehicle?: string;
  vehicleDetails?: Ride["vehicleDetails"];
  completed?: number;
  locale?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  return (
    <Stack gap={8}>
      <HStack align="center" gap={10} style={{ flexWrap: "wrap" }}>
        <Avatar name={driver.name} size={48} />
        <Stack gap={3} style={{ flex: 1, minWidth: 86 }}>
          <HStack gap={4} style={{ flexWrap: "wrap" }}>
            <Label style={{ flexShrink: 1 }}>{driver.name}</Label>
            {driver.verified && (
              <Icon
                name="check"
                tone="success"
                size={16}
                label={hi ? "सत्यापित" : "Verified"}
              />
            )}
          </HStack>
          <HStack gap={4} style={{ flexWrap: "wrap" }}>
            {finite(driver.rating) && driver.rating <= 5 ? (
              <>
                <Icon name="star" tone="warning" size={16} />
                <NumericText
                  variant="caption"
                  value={driver.rating}
                  minimumFractionDigits={1}
                  maximumFractionDigits={1}
                />
              </>
            ) : (
              <Caption>{hi ? "नया चालक" : "New driver"}</Caption>
            )}
            {finite(completed) && (
              <Caption>
                ({completed} {hi ? "यात्राएँ" : "rides"})
              </Caption>
            )}
          </HStack>
        </Stack>
        {vehicle && (
          <Stack
            gap={3}
            align="flex-end"
            style={{ maxWidth: "43%", minWidth: 0, marginStart: "auto" }}
          >
            <Label align="right">{vehicle}</Label>
            <Caption align="right">
              {[
                vehicleDetails?.color,
                vehicleDetails?.airConditioning ? "AC" : undefined,
              ]
                .filter(Boolean)
                .join(" · ") || (hi ? "वाहन" : "Vehicle")}
            </Caption>
          </Stack>
        )}
      </HStack>
      {vehicle && (
        <Caption>{hi ? "बुकिंग के बाद नंबर" : "Plate shown after booking"}</Caption>
      )}
    </Stack>
  );
}
export function CoRiderPrivacyPanel({
  seats,
  bookedSeats,
  comfortNote,
  optedIn = false,
  locale,
}: {
  seats: number;
  bookedSeats?: number;
  comfortNote?: string;
  optedIn?: boolean;
  locale?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  const [show, setShow] = React.useState(false);
  React.useEffect(() => setShow(false), [comfortNote, optedIn]);
  return (
    <Surface padding={12} radius={12} surfaceTone="muted">
      <Stack gap={8}>
        <HStack gap={8} style={{ flexWrap: "wrap" }} justify="space-between">
          <Label>
            {finite(seats)
              ? Math.floor(seats) + (hi ? " सीट उपलब्ध" : " seats available")
              : hi
                ? "उपलब्धता अज्ञात"
                : "Availability unknown"}
            {finite(bookedSeats)
              ? " · " + bookedSeats + (hi ? " बुक" : " booked")
              : ""}
          </Label>
          <Caption>{hi ? "गोपनीयता" : "Privacy-first pool"}</Caption>
        </HStack>
        <Caption>
          {hi
            ? "बुकिंग से पहले सहयात्रियों की पहचान निजी रहती है।"
            : "Co-rider identity is kept private before booking."}
        </Caption>
        <Caption>
          {hi
            ? "सहमति होने पर ही यात्रा की प्राथमिकता दिखाई जाती है।"
            : "Comfort preferences are shown only when opted in."}
        </Caption>
        {optedIn && comfortNote && (
          <>
            <Checkbox
              label={
                hi
                  ? "सहमति वाली यात्रा प्राथमिकता दिखाएँ"
                  : "Show opted-in travel preference"
              }
              checked={show}
              onChange={setShow}
            />
            <MotionCollapse open={show}>
              <Caption>{comfortNote}</Caption>
            </MotionCollapse>
          </>
        )}
      </Stack>
    </Surface>
  );
}
export function DriverReliabilityStats({
  completed,
  onTimePercent,
  cancellations,
  locale,
}: {
  completed: number;
  onTimePercent: number;
  cancellations: number;
  locale?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  const entries = [
    {
      label: hi ? "समय पर" : "On time",
      value:
        finite(onTimePercent) && onTimePercent <= 100
          ? Math.round(onTimePercent) + "%"
          : "—",
      tone:
        onTimePercent >= 90 && onTimePercent <= 100
          ? ("success" as const)
          : undefined,
    },
    {
      label: hi ? "पूर्ण" : "Completed",
      value: finite(completed) ? Math.floor(completed) : "—",
    },
    {
      label: hi ? "रद्द" : "Cancelled",
      value: finite(cancellations) ? Math.floor(cancellations) : "—",
      tone: cancellations === 0 ? ("success" as const) : undefined,
    },
  ];
  return (
    <Surface padding={12} radius={12} surfaceTone="muted">
      <HStack align="stretch" gap={8}>
        {entries.map((e) => (
          <Stack
            key={e.label}
            align="center"
            gap={4}
            style={{ flex: 1, minWidth: 0 }}
          >
            <NumericText
              variant="title"
              weight="700"
              tone={e.tone}
              align="center"
            >
              {e.value}
            </NumericText>
            <Caption align="center">{e.label}</Caption>
          </Stack>
        ))}
      </HStack>
    </Surface>
  );
}
export type VerificationEvidence = {
  id: string;
  label: string;
  status: VerificationState;
  detail?: string;
};
export function VerifiedIdentityLedger({
  summary,
  evidence = [],
  onInspect,
  locale,
}: {
  summary?: string;
  evidence?: VerificationEvidence[];
  onInspect?: () => void;
  locale?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  const [open, setOpen] = React.useState(false);
  return (
    <Surface padding={12} radius={12} surfaceTone="muted">
      <Stack gap={8}>
        <HStack align="center" justify="space-between">
          <Label style={{ flex: 1, minWidth: 0 }}>
            {hi
              ? "पहचान एवं सुरक्षा सत्यापन"
              : "Verified Identity & Induction Ledger"}
          </Label>
          {(onInspect || evidence.length > 0) && (
            <Button
              label={hi ? "देखें" : "Inspect"}
              variant="link"
              accessibilityState={{ expanded: open }}
              onPress={() => {
                setOpen(!open);
                onInspect?.();
              }}
            />
          )}
        </HStack>
        {!!summary && <Caption>{summary}</Caption>}
        {!summary && !evidence.length && (
          <Caption>
            {hi ? "जानकारी उपलब्ध नहीं" : "Verification information unavailable"}
          </Caption>
        )}
        <MotionCollapse open={open && evidence.length > 0}>
          <Stack gap={8}>
            {evidence.map((e) => {
              const presentation = verificationPresentation(e.status, hi);
              return (
                <Stack key={e.id} gap={4}>
                  <HStack justify="space-between" style={{ flexWrap: "wrap" }}>
                    <Label style={{ flexShrink: 1 }}>{e.label}</Label>
                    <Badge
                      label={presentation.label}
                      tone={presentation.tone}
                    />
                  </HStack>
                  {e.detail && <Caption>{e.detail}</Caption>}
                </Stack>
              );
            })}
          </Stack>
        </MotionCollapse>
      </Stack>
    </Surface>
  );
}
// Only expose a pre-masked label. For unmasked input, retain at most the last four alphanumerics.
export function MaskedRegistrationCopy({
  registration,
  copyable = true,
  locale,
}: {
  registration: string;
  copyable?: boolean;
  locale?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  const trimmed = registration.trim();
  const compact = trimmed.replace(/[^a-zA-Z0-9]/g, "");
  const alreadyMasked = /^[A-Za-z]{2}\s?\d{1,2}\s+[•*]+\s+\d{1,4}$/.test(
    trimmed,
  );
  const safe =
    compact.length > 0
      ? alreadyMasked
        ? trimmed
        : "•••• " +
          (compact.length > 1
            ? compact.slice(-Math.min(4, compact.length - 1))
            : "")
      : "";
  return (
    <Surface padding={12} radius={12} surfaceTone="muted">
      <HStack
        align="center"
        justify="space-between"
        gap={8}
        style={{ flexWrap: "wrap" }}
      >
        <Stack gap={3} style={{ flex: 1, minWidth: 120 }}>
          <Caption>
            {hi ? "छिपा वाहन नंबर" : "Masked registration (pre-booking)"}
          </Caption>
          <Label>{safe || "—"}</Label>
        </Stack>
        {copyable && !!safe && <CopyButton value={safe} />}
      </HStack>
    </Surface>
  );
}
export function RidePolicyLinks({
  policy,
  onPolicyPress,
  locale,
}: {
  policy?: string;
  onPolicyPress?: () => void;
  locale?: string;
}) {
  const t = useTheme();
  const hi = (locale ?? t.locale).startsWith("hi");
  return (
    <Stack gap={4}>
      {onPolicyPress && (
        <Button
          label={
            hi ? "रद्द करने और रिफंड की नीति" : "Cancellation & refund policy"
          }
          variant="link"
          onPress={onPolicyPress}
        />
      )}
      {!!policy && <Caption>{policy}</Caption>}
    </Stack>
  );
}
