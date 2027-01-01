import React from "react";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Image } from "react-native";
import {
  Avatar,
  Badge,
  Chip,
  Counter,
  IconCatalogue,
  Link,
  PulseThemeProvider,
  RadioButton,
  RangeSlider,
  Slider,
  TextInput,
} from "@orrb/pulse";
import { initialsOf } from "../../packages/pulse/src/components/atoms/Avatar/Avatar.styles";

const mount = (ui: React.ReactElement) =>
  render(<PulseThemeProvider reducedMotion>{ui}</PulseThemeProvider>);

test.each([
  ["Ananya Rao", "AR"],
  ["Dr. Ananya Lakshmi Rao", "AR"],
  ["  arjun  ", "A"],
  ["Mary-Jane O'Neil", "MO"],
  ["अनन्या राव", "अर"],
  ["Dr.", "D"],
  ["", ""],
  ["!!!", ""],
])("initials of %p are %p", (name, expected) =>
  expect(initialsOf(name)).toBe(expected),
);
test("avatar falls back to initials when its image fails, and retries a new image", () => {
  const failed = jest.fn();
  const view = mount(
    <Avatar
      name="Ananya Rao"
      src="https://a.test/1.jpg"
      onImageError={failed}
    />,
  );
  expect(screen.getByText("AR")).toBeTruthy();
  fireEvent(view.UNSAFE_getByType(Image), "error", { nativeEvent: {} });
  expect(failed).toHaveBeenCalledTimes(1);
  expect(view.UNSAFE_queryByType(Image)).toBeNull();
  expect(screen.getByText("AR")).toBeTruthy();
  view.rerender(
    <PulseThemeProvider reducedMotion>
      <Avatar name="Ananya Rao" src="https://a.test/2.jpg" />
    </PulseThemeProvider>,
  );
  fireEvent(view.UNSAFE_getByType(Image), "load", {
    nativeEvent: { source: { width: 300, height: 400 } },
  });
  expect(screen.queryByText("AR")).toBeNull();
});
test("avatar announces identity, verification and presence", () => {
  mount(<Avatar name="Arjun R" verified status="away" />);
  expect(screen.getByLabelText("Arjun R, verified, away")).toBeTruthy();
});
test("chip exposes separate select and remove actions and honours disabled", () => {
  const press = jest.fn();
  const remove = jest.fn();
  const view = mount(
    <Chip label="Verified" onPress={press} onRemove={remove} />,
  );
  fireEvent.press(screen.getByRole("button", { name: "Verified" }));
  fireEvent.press(screen.getByRole("button", { name: "Remove Verified" }));
  expect([press.mock.calls.length, remove.mock.calls.length]).toEqual([1, 1]);
  view.rerender(
    <PulseThemeProvider reducedMotion>
      <Chip label="Verified" disabled onPress={press} onRemove={remove} />
    </PulseThemeProvider>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Verified" }));
  fireEvent.press(screen.getByRole("button", { name: "Remove Verified" }));
  expect([press.mock.calls.length, remove.mock.calls.length]).toEqual([1, 1]);
});
const step = (label: string, actionName: string) =>
  fireEvent(screen.getByLabelText(label), "accessibilityAction", {
    nativeEvent: { actionName },
  });
test("slider steps decimals exactly, clamps, and works uncontrolled", () => {
  const change = jest.fn();
  mount(
    <Slider
      label="Level"
      defaultValue={0.2}
      max={0.4}
      step={0.1}
      onChange={change}
    />,
  );
  step("Level", "increment");
  step("Level", "increment");
  step("Level", "increment");
  expect(change.mock.calls).toEqual([[0.3], [0.4]]);
});
test("range slider thumbs cannot cross", () => {
  const change = jest.fn();
  mount(<RangeSlider label="Fare" value={[50, 50]} onChange={change} />);
  step("Fare minimum", "increment");
  expect(change).not.toHaveBeenCalled();
  step("Fare maximum", "increment");
  expect(change).toHaveBeenLastCalledWith([50, 51]);
});
test("counter works uncontrolled and stops at its limit", () => {
  mount(<Counter label="Seats" defaultValue={3} max={4} />);
  fireEvent.press(screen.getByRole("button", { name: "Increase Seats" }));
  expect(screen.getByLabelText("Seats: 4")).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Increase Seats" }).props
      .accessibilityState.disabled,
  ).toBe(true);
});
test("radio supports uncontrolled selection", () => {
  mount(<RadioButton label="Morning" />);
  fireEvent.press(screen.getByRole("radio", { name: "Morning" }));
  expect(
    screen.getByRole("radio", { name: "Morning" }).props.accessibilityState
      .checked,
  ).toBe(true);
});
test("text input reports required, read-only and character count", () => {
  const view = mount(
    <TextInput
      label="Note"
      required
      defaultValue="Gate"
      maxLength={20}
      showCount
    />,
  );
  fireEvent.changeText(screen.getByLabelText("Note, required"), "Gate 2");
  expect(screen.getByText("6/20")).toBeTruthy();
  view.unmount();
  mount(<TextInput label="Reference" value="ORRB" readOnly />);
  expect(screen.getByLabelText("Reference").props.editable).toBe(false);
});
test("badge caps counts and hides zero on request", () => {
  mount(
    <>
      <Badge badgeContent={126} />
      <Badge badgeContent={0} showZero={false} testID="zero" />
    </>,
  );
  expect(screen.getByText("99+")).toBeTruthy();
  expect(screen.queryByTestId("zero")).toBeNull();
});
test("disabled link does not activate", () => {
  const press = jest.fn();
  mount(
    <Link disabled onPress={press}>
      Policy
    </Link>,
  );
  const link = screen.getByRole("link", { name: "Policy" });
  expect(link.props.accessibilityState.disabled).toBe(true);
  expect(link.props.onClick).toBeUndefined();
  expect(link.props.onResponderRelease).toBeUndefined();
});
test("icon gallery finds icons by keyword and shows public imports", () => {
  mount(<IconCatalogue />);
  fireEvent.changeText(screen.getByLabelText("Search icons"), "trash");
  fireEvent.press(screen.getByRole("button", { name: "Delete02" }));
  expect(
    screen.getByText('import { Delete02Icon } from "@orrb/pulse-icons";'),
  ).toBeTruthy();
  fireEvent.changeText(screen.getByLabelText("Search icons"), "zzzz");
  expect(screen.getByText(/No icons match/)).toBeTruthy();
});
