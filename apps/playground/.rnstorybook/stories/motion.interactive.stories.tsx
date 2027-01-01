import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";
import {
  Button,
  HoldToConfirmButton,
  SegmentedControl,
  ContextMenu,
  Skeleton,
  SearchInput,
  RatingInput,
  MotionCollapse,
  MotionEntrance,
  Stack,
  Caption,
  Heading,
  Surface,
  Switch,
  PulseThemeProvider,
  useTheme,
  Text,
} from "@orrb/pulse";
const meta = {
  title: "Foundations/Motion/Interaction examples",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The motion system uses short, interruption-safe transitions and system accessibility preferences.",
      },
    },
  },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
function MotionDemo() {
  const [open, setOpen] = React.useState(false);
  const [step, setStep] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const { appearance, visualStyle } = useTheme();
  return (
    <PulseThemeProvider
      colorMode={appearance}
      visualStyle={visualStyle}
      reducedMotion={reduced ? true : undefined}
    >
      <Stack gap={16}>
        <Switch label="Reduce motion" checked={reduced} onChange={setReduced} />
        <Surface>
          <Stack gap={8}>
            <Heading variant="title">Expandable ride details</Heading>
            <Caption>Tap to see a measured, gentle height transition.</Caption>
            <Button
              label={open ? "Hide details" : "Show details"}
              variant="outline"
              onPress={() => setOpen((v) => !v)}
              accessibilityState={{ expanded: open }}
            />
            <MotionCollapse open={open}>
              <Stack gap={8}>
                <Text>Pickup at Cyber Towers · Gate 2</Text>
                <Caption>400 m walk · Wait near the security booth.</Caption>
                <Text>Drop-off at Gachibowli main entrance</Text>
              </Stack>
            </MotionCollapse>
          </Stack>
        </Surface>
        <Surface>
          <Stack gap={8}>
            <Heading variant="title">State change</Heading>
            <MotionEntrance transitionKey={step}>
              <Text>{step % 2 ? "Ride confirmed" : "Ready to book"}</Text>
            </MotionEntrance>
            <Button
              label="Change state"
              onPress={() => setStep((v) => v + 1)}
            />
          </Stack>
        </Surface>
        <Caption>
          Press 120 ms · content 200 ms · overlays up to 280 ms. No bouncing or
          decorative entrance effects.
        </Caption>
      </Stack>
    </PulseThemeProvider>
  );
}
export const SmoothTransitions: Story = { render: () => <MotionDemo /> };

export const ToggleSquash: Story = {
  render: function Demo() {
    const [on, setOn] = React.useState(false);
    return <Switch label="Ride reminders" checked={on} onChange={setOn} />;
  },
};
export const HoldToDelete: Story = {
  render: function Demo() {
    const [deleted, setDeleted] = React.useState(false);
    return (
      <Stack>
        <HoldToConfirmButton
          label="Hold to delete"
          destructive
          disabled={deleted}
          onPress={() => setDeleted(true)}
        />
        {deleted && (
          <Button
            label="Restore example"
            variant="outline"
            onPress={() => setDeleted(false)}
          />
        )}
      </Stack>
    );
  },
};
export const GlidingTab: Story = {
  render: function Demo() {
    const [value, setValue] = React.useState("upcoming");
    return (
      <SegmentedControl
        options={[
          { value: "upcoming", label: "Upcoming" },
          { value: "active", label: "Active" },
          { value: "past", label: "Past" },
        ]}
        value={value}
        onChange={setValue}
      />
    );
  },
};
export const MenuFromButton: Story = {
  render: function Demo() {
    const [choice, setChoice] = React.useState("");
    return (
      <Stack>
        <ContextMenu
          label="Ride actions"
          actions={[
            { label: "Save ride", onPress: () => setChoice("Ride saved") },
            { label: "Share ride", onPress: () => setChoice("Share selected") },
          ]}
        />
        {choice && <Caption>{choice}</Caption>}
      </Stack>
    );
  },
};
export const SkeletonHandoff: Story = {
  render: function Demo() {
    const [loading, setLoading] = React.useState(true);
    return (
      <Stack>
        <Skeleton loading={loading} height={72}>
          <Surface>
            <Text>Cyber Towers → Gachibowli</Text>
            <Caption>6:30 PM · ₹120</Caption>
          </Surface>
        </Skeleton>
        <Button
          label={loading ? "Show loaded ride" : "Reset loading"}
          variant="outline"
          onPress={() => setLoading((v) => !v)}
        />
      </Stack>
    );
  },
};
export const ButtonToProgress: Story = {
  render: function Demo() {
    const [progress, setProgress] = React.useState<number | undefined>();
    return (
      <Stack>
        <Button
          loading={progress !== undefined && progress < 1}
          progress={progress}
          onPress={() => setProgress(0)}
        >
          Book Ride
        </Button>
        {progress !== undefined && (
          <Button
            variant="outline"
            label={progress < 1 ? "Advance progress" : "Reset example"}
            onPress={() =>
              setProgress(
                progress < 1 ? Math.min(1, progress + 0.25) : undefined,
              )
            }
          />
        )}
      </Stack>
    );
  },
};
export const SearchUnroll: Story = {
  render: function Demo() {
    const [value, setValue] = React.useState("");
    return (
      <SearchInput
        expandable
        placeholder="Find a ride"
        value={value}
        onChangeText={setValue}
      />
    );
  },
};
export const LiquidReviewStar: Story = {
  render: function Demo() {
    const [rating, setRating] = React.useState(2);
    return <RatingInput value={rating} onChange={setRating} />;
  },
};
