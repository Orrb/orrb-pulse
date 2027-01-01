import React from "react";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import {
  DraggableItem,
  PinchToZoom,
  ImageCropper,
  VideoPreview,
  Button,
  PulseThemeProvider,
  Text,
  FilterChip,
  RetryState,
} from "@orrb/pulse";
import { manipulateAsync } from "expo-image-manipulator";
test("disabled and loading buttons prevent duplicate action", () => {
  const press = jest.fn();
  const { rerender } = render(<Button label="Save" loading onPress={press} />);
  fireEvent.press(screen.getByRole("button", { name: "Save" }));
  expect(press).not.toHaveBeenCalled();
  rerender(<Button label="Save" onPress={press} />);
  fireEvent.press(screen.getByRole("button", { name: "Save" }));
  expect(press).toHaveBeenCalledTimes(1);
});
test("draggable controls clamp position and report change", () => {
  const change = jest.fn();
  render(
    <DraggableItem
      axis="x"
      bounds={{ minX: -10, maxX: 10, minY: 0, maxY: 0 }}
      step={16}
      onPositionChange={change}
    >
      <Text>Item</Text>
    </DraggableItem>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Move right" }));
  expect(change).toHaveBeenLastCalledWith({ x: 10, y: 0 });
  fireEvent.press(screen.getByRole("button", { name: "Reset position" }));
  expect(change).toHaveBeenLastCalledWith({ x: 0, y: 0 });
});
test("pinch viewer has accessible zoom controls and clamps zoom", () => {
  const change = jest.fn();
  render(
    <PinchToZoom maxScale={1.25} onScaleChange={change}>
      <Text>Photo</Text>
    </PinchToZoom>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Zoom in" }));
  expect(screen.getByText("125%")).toBeTruthy();
  expect(change).toHaveBeenLastCalledWith(1.25);
  fireEvent.press(screen.getByRole("button", { name: "Reset zoom" }));
  expect(screen.getByText("100%")).toBeTruthy();
});
test("image crop applies integer pixel crop and emits result", async () => {
  const onCrop = jest.fn();
  render(
    <ImageCropper
      uri="file:///sample.jpg"
      imageWidth={100}
      imageHeight={100}
      aspectRatio={1}
      onCrop={onCrop}
    />,
  );
  fireEvent.press(screen.getByRole("button", { name: "Crop image" }));
  await waitFor(() =>
    expect(onCrop).toHaveBeenCalledWith(
      expect.objectContaining({
        uri: "file:///cropped.jpg",
        rect: { originX: 10, originY: 10, width: 80, height: 80 },
      }),
    ),
  );
  expect(manipulateAsync).toHaveBeenCalledWith(
    "file:///sample.jpg",
    [{ crop: { originX: 10, originY: 10, width: 80, height: 80 } }],
    expect.anything(),
  );
});
test("video presents accessible playback controls", () => {
  render(<VideoPreview source={null} title="Ride video" />);
  expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Restart" })).toBeTruthy();
});
test.each([
  ["light", "standard"],
  ["light", "glass"],
  ["dark", "standard"],
  ["dark", "glass"],
] as const)("button mounts in %s %s", (colorMode, visualStyle) => {
  render(
    <PulseThemeProvider colorMode={colorMode} visualStyle={visualStyle}>
      <Button label="Example" />
    </PulseThemeProvider>,
  );
  expect(screen.getByRole("button", { name: "Example" })).toBeTruthy();
});
test("filter chip and retry callback respond", () => {
  const action = jest.fn();
  render(
    <>
      <FilterChip label="Filter" selected onPress={action} />
      <RetryState title="Failed" actionLabel="Retry" onAction={action} />
    </>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Filter" }));
  fireEvent.press(screen.getByRole("button", { name: "Retry" }));
  expect(action).toHaveBeenCalledTimes(2);
});
