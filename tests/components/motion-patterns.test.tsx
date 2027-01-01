import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import {
  Button,
  ContextMenu,
  HoldToConfirmButton,
  PulseThemeProvider,
  RatingInput,
  SearchInput,
  SegmentedControl,
  Skeleton,
  Switch,
  Text,
} from "@orrb/pulse";

const wrap = (node: React.ReactNode) => (
  <PulseThemeProvider reducedMotion>{node}</PulseThemeProvider>
);
test("Toggle Squash updates the switch checked state without a delay", () => {
  const change = jest.fn();
  render(wrap(<Switch label="Reminders" onChange={change} />));
  fireEvent.press(screen.getByRole("switch", { name: "Reminders" }));
  expect(change).toHaveBeenCalledWith(true);
  expect(screen.getByRole("switch").props.accessibilityState.checked).toBe(
    true,
  );
});
test("Hold to Delete ignores a short press and confirms a long press only once", () => {
  const confirm = jest.fn();
  render(
    wrap(<HoldToConfirmButton label="Delete" destructive onPress={confirm} />),
  );
  const button = screen.getByRole("button", { name: "Delete" });
  fireEvent(button, "pressIn", { nativeEvent: {} });
  fireEvent(button, "pressOut", { nativeEvent: {} });
  fireEvent.press(button, { nativeEvent: { detail: 1 } });
  expect(confirm).not.toHaveBeenCalled();
  fireEvent(button, "pressIn", { nativeEvent: {} });
  fireEvent(button, "longPress");
  fireEvent(button, "longPress");
  expect(confirm).toHaveBeenCalledTimes(1);
});
test("Hold to Delete has an accessible confirmation action and respects disabled", () => {
  const confirm = jest.fn();
  const { rerender } = render(
    wrap(<HoldToConfirmButton label="Delete" onPress={confirm} />),
  );
  fireEvent(screen.getByRole("button"), "accessibilityAction", {
    nativeEvent: { actionName: "activate" },
  });
  expect(confirm).toHaveBeenCalledTimes(1);
  rerender(
    wrap(<HoldToConfirmButton label="Delete" disabled onPress={confirm} />),
  );
  fireEvent(screen.getByRole("button"), "longPress");
  expect(confirm).toHaveBeenCalledTimes(1);
});
test("Gliding Tab preserves selection and disabled behavior", () => {
  const change = jest.fn();
  const options = [
    { value: "one", label: "One" },
    { value: "two", label: "Two" },
    { value: "three", label: "Three", disabled: true },
  ];
  const { rerender } = render(
    wrap(<SegmentedControl options={options} value="one" onChange={change} />),
  );
  fireEvent(screen.getByRole("tab", { name: "One" }), "layout", {
    nativeEvent: { layout: { x: 0, width: 90, height: 48 } },
  });
  fireEvent(screen.getByRole("tab", { name: "Two" }), "layout", {
    nativeEvent: { layout: { x: 94, width: 90, height: 48 } },
  });
  fireEvent.press(screen.getByRole("tab", { name: "Two" }));
  fireEvent.press(screen.getByRole("tab", { name: "Three" }));
  expect(change).toHaveBeenCalledTimes(1);
  expect(change).toHaveBeenCalledWith("two");
  rerender(
    wrap(<SegmentedControl options={options} value="two" onChange={change} />),
  );
  expect(
    screen.getByRole("tab", { name: "Two" }).props.accessibilityState.selected,
  ).toBe(true);
});
test("Menu from Button reveals options and closes after selection", () => {
  const select = jest.fn();
  render(
    wrap(
      <ContextMenu
        label="More"
        actions={[{ label: "Save", onPress: select }]}
      />,
    ),
  );
  expect(screen.queryByRole("button", { name: "Save" })).toBeNull();
  fireEvent.press(screen.getByRole("button", { name: "More" }));
  expect(
    screen.getByRole("button", { name: "More" }).props.accessibilityState
      .expanded,
  ).toBe(true);
  fireEvent.press(screen.getByRole("button", { name: "Save" }));
  expect(select).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("button", { name: "Save" })).toBeNull();
});
test("Skeleton Handoff exposes loaded content only after loading completes", () => {
  const { rerender } = render(
    wrap(
      <Skeleton loading>
        <Text>Loaded ride</Text>
      </Skeleton>,
    ),
  );
  expect(screen.queryByText("Loaded ride")).toBeNull();
  rerender(
    wrap(
      <Skeleton loading={false}>
        <Text>Loaded ride</Text>
      </Skeleton>,
    ),
  );
  expect(screen.getByText("Loaded ride")).toBeTruthy();
});
test("Button to Progress disables duplicate submission and reports loading", () => {
  const submit = jest.fn();
  const { rerender } = render(
    wrap(
      <Button loading progress={0.5} onPress={submit}>
        Book Ride
      </Button>,
    ),
  );
  expect(screen.getByText("50%")).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Book Ride" }).props.accessibilityState
      .busy,
  ).toBe(true);
  fireEvent.press(screen.getByRole("button", { name: "Book Ride" }));
  expect(submit).not.toHaveBeenCalled();
  rerender(wrap(<Button onPress={submit}>Book Ride</Button>));
  fireEvent.press(screen.getByRole("button", { name: "Book Ride" }));
  expect(submit).toHaveBeenCalledTimes(1);
});
test("Search Unroll expands into an editable field and provides a clear action", () => {
  const change = jest.fn();
  render(wrap(<SearchInput expandable onChangeText={change} />));
  fireEvent.press(screen.getByRole("button", { name: "Search" }));
  fireEvent.changeText(screen.getByLabelText("Search"), "ride");
  expect(change).toHaveBeenCalledWith("ride");
  fireEvent.press(screen.getByRole("button", { name: "Clear search" }));
  expect(change).toHaveBeenLastCalledWith("");
});
test("Liquid Review Star is a controlled accessible rating", () => {
  const change = jest.fn();
  const { rerender } = render(
    wrap(<RatingInput value={2} onChange={change} />),
  );
  fireEvent.press(screen.getByRole("radio", { name: "4 of 5 stars" }));
  expect(change).toHaveBeenCalledWith(4);
  rerender(wrap(<RatingInput value={4} onChange={change} />));
  expect(
    screen.getByRole("radio", { name: "4 of 5 stars" }).props.accessibilityState
      .checked,
  ).toBe(true);
});
