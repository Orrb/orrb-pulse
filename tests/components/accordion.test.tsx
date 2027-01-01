import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { Accordion, PulseThemeProvider, Text } from "@orrb/pulse";

test("controlled Accordion announces state and reports the requested expansion", () => {
  const onOpenChange = jest.fn();
  const { rerender } = render(
    <PulseThemeProvider reducedMotion>
      <Accordion
        title="Ride details"
        description="Pickup information"
        open={false}
        onOpenChange={onOpenChange}
      >
        <Text>Gate 2</Text>
      </Accordion>
    </PulseThemeProvider>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Ride details" }));
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(screen.queryByText("Gate 2")).toBeNull();
  rerender(
    <PulseThemeProvider reducedMotion>
      <Accordion title="Ride details" open onOpenChange={onOpenChange}>
        <Text>Gate 2</Text>
      </Accordion>
    </PulseThemeProvider>,
  );
  expect(
    screen.getByRole("button", { name: "Ride details" }).props
      .accessibilityState.expanded,
  ).toBe(true);
  expect(screen.getByText("Gate 2")).toBeTruthy();
});

test("disabled Accordion does not call the expansion handler", () => {
  const onOpenChange = jest.fn();
  render(
    <PulseThemeProvider reducedMotion>
      <Accordion title="Ride details" disabled onOpenChange={onOpenChange}>
        <Text>Gate 2</Text>
      </Accordion>
    </PulseThemeProvider>,
  );
  const button = screen.getByRole("button", { name: "Ride details" });
  expect(button.props.accessibilityState.disabled).toBe(true);
  fireEvent.press(button);
  expect(onOpenChange).not.toHaveBeenCalled();
});
