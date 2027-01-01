import React from "react";
import {
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react-native";
import {
  Accordion,
  AvatarGroup,
  MotionCollapse,
  PulseThemeProvider,
  Text,
  Button,
} from "@orrb/pulse";
import { RideOfferCard, type Ride } from "@orrb/pulse-rides";
const ride: Ride = {
  id: "demo",
  origin: "Cyber Towers",
  destination: "Gachibowli",
  departure: "6:30 PM",
  distanceKm: 18,
  durationMinutes: 35,
  seats: 2,
  pricePerSeat: 120,
  driver: { name: "Arjun R.", rating: 4.8, verified: true },
  baseContribution: 110,
  feePerSeat: 10,
  pickup: {
    walkingMeters: 400,
    walkingMinutes: 4,
    instructions: "Near security booth",
  },
  comfortNote: "Quiet commute",
};
test("reduced motion disclosure mounts and unmounts without waiting", () => {
  const { rerender } = render(
    <PulseThemeProvider reducedMotion>
      <MotionCollapse open={false}>
        <Text>Details</Text>
      </MotionCollapse>
    </PulseThemeProvider>,
  );
  expect(screen.queryByText("Details")).toBeNull();
  rerender(
    <PulseThemeProvider reducedMotion>
      <MotionCollapse open>
        <Text>Details</Text>
      </MotionCollapse>
    </PulseThemeProvider>,
  );
  expect(screen.getByText("Details")).toBeTruthy();
  rerender(
    <PulseThemeProvider reducedMotion>
      <MotionCollapse open={false}>
        <Text>Details</Text>
      </MotionCollapse>
    </PulseThemeProvider>,
  );
  expect(screen.queryByText("Details")).toBeNull();
});
test("accordion toggles accessibility expanded state", () => {
  render(
    <PulseThemeProvider reducedMotion>
      <Accordion title="Pickup">
        <Text>Gate 2</Text>
      </Accordion>
    </PulseThemeProvider>,
  );
  const control = screen.getByRole("button", { name: /Pickup/ });
  fireEvent.press(control);
  expect(
    screen.getByRole("button", { name: /Pickup/ }).props.accessibilityState
      .expanded,
  ).toBe(true);
  expect(screen.getByText("Gate 2")).toBeTruthy();
  fireEvent.press(control);
  expect(screen.queryByText("Gate 2")).toBeNull();
});
test("press feedback preserves callback and disabled behavior", () => {
  const onPress = jest.fn();
  const { rerender } = render(
    <PulseThemeProvider reducedMotion>
      <Button label="Confirm" onPress={onPress} />
    </PulseThemeProvider>,
  );
  fireEvent(screen.getByRole("button", { name: "Confirm" }), "pressIn", {
    nativeEvent: {},
  });
  fireEvent.press(screen.getByRole("button", { name: "Confirm" }));
  fireEvent(screen.getByRole("button", { name: "Confirm" }), "pressOut", {
    nativeEvent: {},
  });
  expect(onPress).toHaveBeenCalledTimes(1);
  rerender(
    <PulseThemeProvider reducedMotion>
      <Button label="Confirm" disabled onPress={onPress} />
    </PulseThemeProvider>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Confirm" }));
  expect(onPress).toHaveBeenCalledTimes(1);
});
test("ride detail supports seat pricing and transparent booking callback", async () => {
  const book = jest.fn();
  render(
    <PulseThemeProvider reducedMotion>
      <RideOfferCard ride={ride} variant="expandable" onBookSeats={book} />
    </PulseThemeProvider>,
  );
  expect(screen.queryByText("Total contribution")).toBeNull();
  fireEvent.press(screen.getByRole("button", { name: "View ride details" }));
  expect(screen.getByText("Total contribution")).toBeTruthy();
  fireEvent.press(screen.getByRole("button", { name: "Increase Seats" }));
  await waitFor(() =>
    expect(screen.getByRole("button", { name: /Book ride.*240/ })).toBeTruthy(),
  );
  fireEvent.press(screen.getByRole("button", { name: /Book ride.*240/ }));
  expect(book).toHaveBeenCalledWith(2, 240);
  fireEvent.press(screen.getByRole("button", { name: "Hide ride details" }));
  expect(screen.queryByText("Total contribution")).toBeNull();
});
test("avatar group exposes overflow and member action", () => {
  const onMemberPress = jest.fn();
  render(
    <AvatarGroup
      people={[
        { id: "1", name: "Ananya" },
        { id: "2", name: "Arjun" },
        { id: "3", name: "Mira" },
      ]}
      max={2}
      onMemberPress={onMemberPress}
    />,
  );
  expect(screen.getByLabelText("1 more members")).toBeTruthy();
  fireEvent.press(screen.getByRole("button", { name: "Ananya" }));
  expect(onMemberPress).toHaveBeenCalledWith({ id: "1", name: "Ananya" });
});
