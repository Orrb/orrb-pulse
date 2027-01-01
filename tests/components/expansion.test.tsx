import React from "react";
import { render, fireEvent, screen } from "@testing-library/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as Icons from "@orrb/pulse-icons";
import * as Pulse from "@orrb/pulse";
import { GanttChartV2 } from "@orrb/pulse-charts";
const mount = (child: React.ReactNode) =>
  render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, right: 0, bottom: 0, left: 0 },
      }}
    >
      <Pulse.PulseThemeProvider reducedMotion>{child}</Pulse.PulseThemeProvider>
    </SafeAreaProvider>,
  );
test("standalone icon exports and backward compatibility", () => {
  expect(Icons.referenceIconNames).toHaveLength(502);
  expect(Pulse.Icon).toBe(Icons.Icon);
  expect(Pulse.ReferenceIcon).toBe(Icons.ReferenceIcon);
  for (const name of Icons.referenceIconNames)
    expect(typeof Icons[name]).toBe("function");
  const tree = render(
    <Icons.ReferenceIcon name="ApqrIcon" label="Document approval" />,
  );
  expect(tree.toJSON()).toBeDefined();
});
test("tag input rejects duplicates and supports removal", () => {
  const update = jest.fn();
  mount(<Pulse.TagInput defaultValue={["Commute"]} onChange={update} />);
  fireEvent.changeText(screen.getByLabelText("Tags"), "commute");
  expect(
    screen.getByRole("button", { name: "Add tag" }).props.accessibilityState
      .disabled,
  ).toBe(true);
  fireEvent.changeText(screen.getByLabelText("Tags"), "Weekend");
  fireEvent.press(screen.getByRole("button", { name: "Add tag" }));
  expect(update).toHaveBeenLastCalledWith(["Commute", "Weekend"]);
  fireEvent.press(screen.getByRole("button", { name: "Remove Commute" }));
  expect(update).toHaveBeenLastCalledWith(["Weekend"]);
});
test("annotation adds a normalized marker and removes it", () => {
  const update = jest.fn();
  mount(<Pulse.ImageAnnotator onChange={update} />);
  fireEvent.press(screen.getByRole("button", { name: "Add center marker" }));
  expect(update).toHaveBeenCalledWith([
    expect.objectContaining({ x: 0.5, y: 0.5, tool: "pin" }),
  ]);
  fireEvent.press(screen.getByRole("button", { name: "Remove Annotation 1" }));
  expect(update).toHaveBeenLastCalledWith([]);
});
test("audio transport calls provided adapter and clamps seek", () => {
  const seek = jest.fn(),
    play = jest.fn();
  mount(
    <Pulse.AudioPlayer
      duration={30}
      position={25}
      onSeek={seek}
      onPlay={play}
    />,
  );
  fireEvent.press(screen.getByRole("button", { name: "+10 seconds" }));
  expect(seek).toHaveBeenCalledWith(30);
  fireEvent.press(screen.getByRole("button", { name: "Play" }));
  expect(play).toHaveBeenCalled();
});
test("task switcher selects and Gantt chart exposes callback", () => {
  const task = jest.fn();
  mount(
    <>
      <Pulse.TaskSwitcher
        tasks={[
          { id: "one", title: "Review" },
          { id: "two", title: "Approve" },
        ]}
        onChange={task}
      />
      <GanttChartV2
        tasks={[
          { id: "a", title: "Delivery", start: 1, end: 5, progress: 100 },
        ]}
        onSelect={task}
      />
    </>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Approve" }));
  expect(task).toHaveBeenCalledWith("two");
  fireEvent.press(screen.getByRole("button", { name: "Select Delivery" }));
  expect(task).toHaveBeenCalledWith("a");
});
