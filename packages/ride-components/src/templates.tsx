import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { primitive } from "@orrb/pulse-designkit";
import {
  Screen,
  AppBar,
  ScrollContainer,
  KeyboardAwareContainer,
  Stack,
  Divider,
  Icon,
  Loader,
  LargeTitleHeader,
  Card,
  SectionCard,
  FilterChip,
  Heading,
  Text,
  Button,
  TextInput,
  PhoneNumberInput,
  OTPInput,
  Switch,
  SegmentedControl,
  EmptyState,
  OfflineState,
  ErrorState,
  ProgressStepper,
  Timeline,
  useTheme,
} from "@orrb/pulse";
import {
  RideOfferCard,
  RideSummaryCard,
  DriverProfileCard,
  DriverPassengerModeSelector,
  RideCreationStepper,
  VehicleCard,
  VehicleInsuranceCard,
  RideCompletionCard,
  PassengerSeatSelector,
  RideCostEstimator,
  FareBreakdown,
  type Ride,
  type ProfileProps,
  type FareLine,
} from "./rides";
import {
  RecurringRideCard,
  ChatBubble,
  ChatComposer,
  PickupPINDisplay,
  NotificationCard,
  EmergencyActionButton,
  SafetyInformationCard,
  VerificationStatusCard,
} from "./coordination";
import { IconTile } from "./icon-tile";
export function TemplateShell({
  title,
  subtitle,
  onBack,
  children,
  footer,
  section = true,
  stickToEnd = false,
}: React.PropsWithChildren<{
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  footer?: React.ReactNode;
  /** Wraps the content in a SectionCard; disable only for full-bleed content. */
  section?: boolean;
  /** Scrolls to the newest content as it grows, for conversations. */
  stickToEnd?: boolean;
}>) {
  const { palette } = useTheme();
  const scroll = React.useRef<ScrollView>(null);
  return (
    <Screen>
      {(title || onBack) && (
        <View style={{ paddingHorizontal: primitive.spacing.lg }}>
          <AppBar title={title ?? ""} subtitle={subtitle} onBack={onBack} />
        </View>
      )}
      <KeyboardAwareContainer>
        <ScrollContainer
          ref={scroll}
          style={{ flex: 1 }}
          onContentSizeChange={
            stickToEnd
              ? () => scroll.current?.scrollToEnd({ animated: false })
              : undefined
          }
        >
          {section ? <SectionCard>{children}</SectionCard> : children}
        </ScrollContainer>
        {footer && (
          <View
            style={{
              paddingHorizontal: primitive.spacing.lg,
              paddingVertical: primitive.spacing.md,
              borderTopWidth: StyleSheet.hairlineWidth,
              borderTopColor: palette.border,
              backgroundColor: palette.surface,
            }}
          >
            {footer}
          </View>
        )}
      </KeyboardAwareContainer>
    </Screen>
  );
}
export function SplashScreen({
  title = "ORRB",
  subtitle = "Share your everyday journey",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <Screen>
      <Stack align="center" justify="center" style={{ flex: 1 }}>
        <IconTile name="car" size={88} />
        <Heading variant="display" align="center">
          {title}
        </Heading>
        <Text muted align="center">
          {subtitle}
        </Text>
        <View style={{ marginTop: primitive.spacing.xl }}>
          <Loader />
        </View>
      </Stack>
    </Screen>
  );
}
export function OnboardingScreen({
  pages,
  index,
  onNext,
  onBack,
}: {
  pages: { title: string; description: string; visual?: React.ReactNode }[];
  index: number;
  onNext: () => void;
  onBack?: () => void;
}) {
  const page = pages[index];
  return (
    <TemplateShell
      onBack={onBack}
      section={false}
      footer={
        <Button
          size="lg"
          label={index === pages.length - 1 ? "Get started" : "Continue"}
          onPress={onNext}
        />
      }
    >
      <Stack>
        <ProgressStepper steps={pages.map((p) => p.title)} current={index} />
        {page?.visual}
        <Heading variant="display">{page?.title}</Heading>
        <Text muted>{page?.description}</Text>
      </Stack>
    </TemplateShell>
  );
}
export function LoginScreen({
  phone,
  onPhoneChange,
  onContinue,
  error,
  loading,
}: {
  phone: string;
  onPhoneChange: (v: string) => void;
  onContinue: () => void;
  error?: string;
  loading?: boolean;
}) {
  return (
    <TemplateShell
      section={false}
      footer={
        <Button
          size="lg"
          label="Continue"
          onPress={onContinue}
          loading={loading}
          disabled={!phone.trim()}
        />
      }
    >
      <View style={{ paddingTop: primitive.spacing.xxl }}>
        <IconTile name="car" size={64} />
      </View>
      <Stack gap={4}>
        <Heading variant="display">Welcome to ORRB</Heading>
        <Text muted>Enter your mobile number to continue.</Text>
      </Stack>
      <PhoneNumberInput
        label="Mobile number"
        value={phone}
        onChangeText={onPhoneChange}
        error={error}
        autoFocus
      />
    </TemplateShell>
  );
}
export function PhoneVerificationScreen({
  phone,
  onPhoneChange,
  onContinue,
  error,
  loading,
}: React.ComponentProps<typeof LoginScreen>) {
  return (
    <TemplateShell
      title="Verify mobile number"
      section={false}
      footer={
        <Button
          size="lg"
          label="Send verification code"
          loading={loading}
          disabled={!phone.trim()}
          onPress={onContinue}
        />
      }
    >
      <Text muted>Enter your number to receive a one-time login code.</Text>
      <PhoneNumberInput
        label="Mobile number"
        value={phone}
        onChangeText={onPhoneChange}
        error={error}
      />
    </TemplateShell>
  );
}
export function OTPVerificationScreen({
  phone,
  code,
  onChange,
  onVerify,
  onResend,
  loading,
}: {
  phone: string;
  code: string;
  onChange: (v: string) => void;
  onVerify: () => void;
  onResend: () => void;
  loading?: boolean;
}) {
  return (
    <TemplateShell
      title="Verify mobile number"
      section={false}
      footer={
        <Button
          size="lg"
          label="Verify code"
          disabled={code.length !== 6}
          loading={loading}
          onPress={onVerify}
        />
      }
    >
      <Text>Enter the code sent to {phone}.</Text>
      <OTPInput value={code} onChange={onChange} />
      <Button label="Resend code" variant="ghost" onPress={onResend} />
    </TemplateShell>
  );
}
type DiscoveryFilter = "all" | "verified" | "seats";
const discoveryFilters: { id: DiscoveryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "verified", label: "Verified" },
  { id: "seats", label: "Seats available" },
];

export function RideDiscoveryScreen({
  mode,
  onModeChange,
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
  onSearch,
  rides,
  onRide,
}: {
  mode: "driver" | "passenger";
  onModeChange: (v: "driver" | "passenger") => void;
  origin: string;
  destination: string;
  onOriginChange: (v: string) => void;
  onDestinationChange: (v: string) => void;
  onSearch: () => void;
  rides: Ride[];
  onRide: (ride: Ride) => void;
}) {
  const [filter, setFilter] = React.useState<DiscoveryFilter>("all");
  const visible = rides.filter(
    (r) =>
      filter === "all" ||
      (filter === "verified"
        ? !!(r.driver.verified || r.organizationVerified)
        : r.seats > 0),
  );
  return (
    <TemplateShell section={false}>
      <LargeTitleHeader
        title="Your daily commute"
        subtitle={
          mode === "driver"
            ? "Share your empty seats"
            : "Find a ride along your route"
        }
      />
      <DriverPassengerModeSelector value={mode} onChange={onModeChange} />
      <Card variant="elevated" padding={16}>
        <Stack>
          <TextInput
            label="Pickup"
            leading={<Icon name="location" size={20} tone="success" />}
            value={origin}
            onChangeText={onOriginChange}
          />
          <TextInput
            label="Destination"
            leading={<Icon name="map-pin" size={20} muted />}
            value={destination}
            onChangeText={onDestinationChange}
          />
          <Button
            size="lg"
            startIcon={
              <Icon name={mode === "driver" ? "plus" : "search"} size={20} />
            }
            label={mode === "driver" ? "Create ride" : "Search rides"}
            onPress={onSearch}
          />
        </Stack>
      </Card>
      <Heading variant="title">Recommended</Heading>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        {discoveryFilters.map((f) => (
          <FilterChip
            key={f.id}
            label={f.label}
            selected={filter === f.id}
            onPress={() => setFilter(f.id)}
          />
        ))}
      </ScrollView>
      {visible.length ? (
        visible.map((r) => (
          <RideOfferCard key={r.id} ride={r} onView={() => onRide(r)} />
        ))
      ) : (
        <EmptyState
          icon="search"
          title="No rides match this filter"
          description="Show all rides to see every option."
          actionLabel="Show all"
          onAction={() => setFilter("all")}
        />
      )}
    </TemplateShell>
  );
}
export const HomeScreen = RideDiscoveryScreen;
export function RideSearchResultsScreen({
  rides,
  onRide,
  onBack,
}: {
  rides: Ride[];
  onRide: (r: Ride) => void;
  onBack?: () => void;
}) {
  return (
    <TemplateShell
      title="Matching rides"
      subtitle={
        rides.length
          ? rides.length + (rides.length === 1 ? " ride" : " rides")
          : undefined
      }
      onBack={onBack}
      section={false}
    >
      {rides.length ? (
        rides.map((r) => (
          <RideOfferCard key={r.id} ride={r} onView={() => onRide(r)} />
        ))
      ) : (
        <EmptyState
          icon="search"
          title="No rides found"
          description="Try another pickup or departure time."
        />
      )}
    </TemplateShell>
  );
}
export type RideDetailsScreenProps = {
  ride: Ride;
  onRequest?: () => void;
  onBack?: () => void;
  onBookSeats?: (seats: number, total: number) => void;
  bookingPolicy?: string;
  onPolicyPress?: () => void;
  onInspectVerification?: () => void;
  loading?: boolean;
  locale?: string;
  currencyCode?: string;
};
export function RideDetailsScreen({
  ride,
  onRequest,
  onBack,
  onBookSeats,
  bookingPolicy,
  onPolicyPress,
  onInspectVerification,
  loading = false,
  locale,
  currencyCode,
}: RideDetailsScreenProps) {
  const theme = useTheme();
  const hi = (locale ?? theme.locale).startsWith("hi");
  return (
    <TemplateShell
      title={hi ? "यात्रा विवरण" : "Ride details"}
      onBack={onBack}
      section={false}
    >
      <RideOfferCard
        ride={ride}
        variant="detailed"
        onRequest={onRequest}
        onBookSeats={onBookSeats}
        bookingPolicy={bookingPolicy}
        onPolicyPress={onPolicyPress}
        onInspectVerification={onInspectVerification}
        loading={loading}
        locale={locale}
        currencyCode={currencyCode}
        seatSelectionStyle="segmented"
      />
    </TemplateShell>
  );
}
export function RideCreationScreen({
  step,
  onNext,
  onBack,
  children,
  valid = true,
}: React.PropsWithChildren<{
  step: number;
  onNext: () => void;
  onBack?: () => void;
  valid?: boolean;
}>) {
  return (
    <TemplateShell
      title="Offer a ride"
      onBack={onBack}
      footer={
        <Button
          size="lg"
          label={step === 3 ? "Publish ride" : "Continue"}
          disabled={!valid}
          onPress={onNext}
        />
      }
    >
      <RideCreationStepper current={step} />
      {children}
    </TemplateShell>
  );
}
export function RouteSelectionScreen({
  children,
  onContinue,
}: React.PropsWithChildren<{ onContinue: () => void }>) {
  return (
    <TemplateShell
      title="Choose your route"
      footer={<Button size="lg" label="Continue" onPress={onContinue} />}
    >
      {children}
    </TemplateShell>
  );
}
export function RideRequestScreen({
  ride,
  seats,
  onSeatsChange,
  onRequest,
}: {
  ride: Ride;
  seats: number;
  onSeatsChange: (n: number) => void;
  onRequest: () => void;
}) {
  return (
    <TemplateShell
      title="Request seats"
      section={false}
      footer={
        <Button
          size="lg"
          label="Send request"
          disabled={ride.seats < seats || seats < 1}
          onPress={onRequest}
        />
      }
    >
      <RideSummaryCard ride={ride} />
      <SectionCard>
        <PassengerSeatSelector
          value={seats}
          onChange={onSeatsChange}
          max={ride.seats}
        />
      </SectionCard>
      <RideCostEstimator amount={ride.pricePerSeat * seats} seats={seats} />
    </TemplateShell>
  );
}
export function BookingConfirmationScreen({
  ride,
  onDone,
}: {
  ride: Ride;
  onDone: () => void;
}) {
  return (
    <TemplateShell
      title="Request sent"
      section={false}
      footer={<Button size="lg" label="Done" onPress={onDone} />}
    >
      <EmptyState
        title="You're one step closer"
        description="The driver will review your request."
        tone="success"
      />
      <RideSummaryCard ride={ride} />
    </TemplateShell>
  );
}
export function UpcomingRidesScreen({
  rides,
  onView,
}: {
  rides: Ride[];
  onView: (r: Ride) => void;
}) {
  return (
    <TemplateShell title="Upcoming rides" section={false}>
      {rides.length ? (
        rides.map((r) => (
          <RideOfferCard key={r.id} ride={r} onView={() => onView(r)} />
        ))
      ) : (
        <EmptyState icon="calendar" title="No upcoming rides" />
      )}
    </TemplateShell>
  );
}
export function DriverDashboardScreen({
  rides,
  onView,
  onCreate,
}: React.ComponentProps<typeof UpcomingRidesScreen> & {
  onCreate?: () => void;
}) {
  return (
    <TemplateShell
      title="Driver dashboard"
      section={false}
      footer={
        onCreate && (
          <Button
            size="lg"
            startIcon={<Icon name="plus" size={20} />}
            label="Offer a ride"
            onPress={onCreate}
          />
        )
      }
    >
      <Heading variant="title">
        {rides.length} upcoming {rides.length === 1 ? "ride" : "rides"}
      </Heading>
      {rides.map((r) => (
        <RideOfferCard
          key={r.id}
          ride={r}
          onView={() => onView(r)}
          requestLabel="Manage ride"
        />
      ))}
      {!rides.length && <EmptyState icon="car" title="No rides offered yet" />}
    </TemplateShell>
  );
}
export function PassengerDashboardScreen({
  rides,
  onView,
  onSearch,
}: React.ComponentProps<typeof UpcomingRidesScreen> & {
  onSearch?: () => void;
}) {
  return (
    <TemplateShell
      title="Passenger dashboard"
      section={false}
      footer={
        onSearch && (
          <Button
            size="lg"
            startIcon={<Icon name="search" size={20} />}
            label="Find a ride"
            onPress={onSearch}
          />
        )
      }
    >
      <Heading variant="title">Your booked rides</Heading>
      {rides.map((r) => (
        <RideOfferCard key={r.id} ride={r} onView={() => onView(r)} />
      ))}
      {!rides.length && (
        <EmptyState icon="calendar" title="No upcoming bookings" />
      )}
    </TemplateShell>
  );
}
export function RideHistoryScreen({
  rides,
  onRate,
}: {
  rides: Ride[];
  onRate?: (r: Ride) => void;
}) {
  return (
    <TemplateShell title="Ride history" section={false}>
      {rides.length ? (
        rides.map((r) => (
          <RideCompletionCard
            key={r.id}
            ride={r}
            onRate={onRate ? () => onRate(r) : undefined}
          />
        ))
      ) : (
        <EmptyState icon="clock" title="No completed rides" />
      )}
    </TemplateShell>
  );
}
export type ActiveRideScreenProps = React.PropsWithChildren<{
  ride: Ride;
  steps: React.ComponentProps<typeof Timeline>["items"];
  pin: string;
  onEmergency: () => void;
  onBack?: () => void;
  showPickupPin?: boolean;
  locale?: string;
  currencyCode?: string;
}>;
export function ActiveRideScreen({
  ride,
  steps,
  pin,
  onEmergency,
  onBack,
  showPickupPin = true,
  locale,
  currencyCode,
  children,
}: ActiveRideScreenProps) {
  const theme = useTheme();
  const hi = (locale ?? theme.locale).startsWith("hi");
  return (
    <TemplateShell
      title={hi ? "सक्रिय यात्रा" : "Active ride"}
      onBack={onBack}
      footer={<EmergencyActionButton onPress={onEmergency} />}
      section={false}
    >
      <RideSummaryCard
        ride={ride}
        variant="active"
        locale={locale}
        currencyCode={currencyCode}
      />
      {children}
      {steps.length > 0 && (
        <SectionCard>
          <Timeline items={steps} />
        </SectionCard>
      )}
      {showPickupPin && pin && <PickupPINDisplay pin={pin} />}
    </TemplateShell>
  );
}
export function RecurringRideManagementScreen({
  items,
  onEdit,
}: {
  items: { id: string; title: string; schedule: string }[];
  onEdit: (id: string) => void;
}) {
  return (
    <TemplateShell title="Recurring rides" section={false}>
      {items.map((i) => (
        <RecurringRideCard key={i.id} {...i} onEdit={() => onEdit(i.id)} />
      ))}
    </TemplateShell>
  );
}
export function VehicleManagementScreen({
  vehicles,
  onAdd,
  onEdit,
}: {
  vehicles: {
    id: string;
    name: string;
    registration: string;
    seats: number;
    verified?: boolean;
  }[];
  onAdd: () => void;
  onEdit: (id: string) => void;
}) {
  return (
    <TemplateShell
      title="Vehicles"
      section={false}
      footer={
        <Button
          size="lg"
          startIcon={<Icon name="plus" size={20} />}
          label="Add vehicle"
          onPress={onAdd}
        />
      }
    >
      {vehicles.map((v) => (
        <VehicleCard key={v.id} {...v} onEdit={() => onEdit(v.id)} />
      ))}
      <VehicleInsuranceCard />
    </TemplateShell>
  );
}
export function ProfileScreen({
  profile,
  onEdit,
  children,
}: React.PropsWithChildren<{ profile: ProfileProps; onEdit: () => void }>) {
  return (
    <TemplateShell title="Profile" section={false}>
      <DriverProfileCard {...profile} />
      <Button label="Edit profile" variant="outline" onPress={onEdit} />
      {children}
    </TemplateShell>
  );
}
export function NotificationCenterScreen({
  notifications,
  onOpen,
}: {
  notifications: {
    id: string;
    title: string;
    message: string;
    time: string;
    unread?: boolean;
  }[];
  onOpen: (id: string) => void;
}) {
  return (
    <TemplateShell title="Notifications" section={false}>
      {notifications.length ? (
        notifications.map((n) => (
          <NotificationCard key={n.id} {...n} onPress={() => onOpen(n.id)} />
        ))
      ) : (
        <EmptyState icon="bell" title="You're all caught up" />
      )}
    </TemplateShell>
  );
}
export function ChatScreen({
  title,
  messages,
  onSend,
  onBack,
}: {
  title: string;
  messages: {
    id: string;
    message: string;
    sender?: string;
    time?: string;
    mine?: boolean;
  }[];
  onSend: (v: string) => void;
  onBack?: () => void;
}) {
  return (
    <TemplateShell
      title={title}
      onBack={onBack}
      section={false}
      stickToEnd
      footer={<ChatComposer onSend={onSend} />}
    >
      {messages.map((m) => (
        <ChatBubble key={m.id} {...m} />
      ))}
    </TemplateShell>
  );
}
export function SettingsScreen({
  settings,
  onChange,
}: {
  settings: { id: string; label: string; value: boolean }[];
  onChange: (id: string, v: boolean) => void;
}) {
  return (
    <TemplateShell title="Settings">
      {settings.map((s, i) => (
        <React.Fragment key={s.id}>
          {i > 0 && <Divider />}
          <Switch
            label={s.label}
            checked={s.value}
            onChange={(v) => onChange(s.id, v)}
          />
        </React.Fragment>
      ))}
    </TemplateShell>
  );
}
export function AppearanceSettingsScreen({
  mode,
  onMode,
  style,
  onStyle,
  reduceMotion,
  onReduceMotion,
  reduceTransparency,
  onReduceTransparency,
}: {
  mode: string;
  onMode: (v: string) => void;
  style: string;
  onStyle: (v: string) => void;
  reduceMotion: boolean;
  onReduceMotion: (v: boolean) => void;
  reduceTransparency: boolean;
  onReduceTransparency: (v: boolean) => void;
}) {
  return (
    <TemplateShell title="Appearance" section={false}>
      <SectionCard title="Color mode">
        <SegmentedControl
          accessibilityLabel="Color mode"
          value={mode}
          onChange={onMode}
          options={[
            { label: "Light", value: "light" },
            { label: "Dark", value: "dark" },
            { label: "System", value: "system" },
          ]}
        />
      </SectionCard>
      <SectionCard title="Visual style">
        <SegmentedControl
          accessibilityLabel="Visual style"
          value={style}
          onChange={onStyle}
          options={[
            { label: "Standard", value: "standard" },
            { label: "Glass", value: "glass" },
          ]}
        />
      </SectionCard>
      <SectionCard title="Accessibility">
        <Switch
          label="Reduce motion"
          checked={reduceMotion}
          onChange={onReduceMotion}
        />
        <Divider />
        <Switch
          label="Reduce transparency"
          checked={reduceTransparency}
          onChange={onReduceTransparency}
        />
      </SectionCard>
    </TemplateShell>
  );
}
export function SafetyCenterScreen({
  onEmergency,
  onShare,
  children,
}: React.PropsWithChildren<{ onEmergency: () => void; onShare: () => void }>) {
  return (
    <TemplateShell title="Safety center" section={false}>
      <SafetyInformationCard message="Share your journey with someone you trust." />
      <EmergencyActionButton onPress={onEmergency} />
      <Button
        label="Share ride details"
        variant="outline"
        size="lg"
        startIcon={<Icon name="share" size={20} />}
        onPress={onShare}
      />
      {children}
    </TemplateShell>
  );
}
export function CostSharingScreen({
  lines,
  total,
}: {
  lines: FareLine[];
  total: number;
}) {
  return (
    <TemplateShell title="Cost sharing" section={false}>
      <FareBreakdown lines={lines} total={total} />
    </TemplateShell>
  );
}
export function VerificationScreen({
  verified,
  onStart,
}: {
  verified: boolean;
  onStart: () => void;
}) {
  return (
    <TemplateShell
      title="Verification"
      section={false}
      footer={
        !verified && (
          <Button size="lg" label="Start verification" onPress={onStart} />
        )
      }
    >
      <VerificationStatusCard
        verified={verified}
        detail={
          verified
            ? "Your profile is verified."
            : "Verify your identity before your first ride."
        }
      />
    </TemplateShell>
  );
}
export function OfflineScreen({ onRetry }: { onRetry: () => void }) {
  return (
    <TemplateShell section={false}>
      <OfflineState
        title="You’re offline"
        description="Reconnect to continue."
        actionLabel="Retry"
        onAction={onRetry}
      />
    </TemplateShell>
  );
}
export function ErrorScreen({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <TemplateShell section={false}>
      <ErrorState
        title="Unable to continue"
        description={message}
        actionLabel="Try again"
        onAction={onRetry}
      />
    </TemplateShell>
  );
}
