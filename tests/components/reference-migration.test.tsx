import React from "react";
import {
  render,
  fireEvent,
  screen,
  waitFor,
} from "@testing-library/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import * as Pulse from "@orrb/pulse";
import {
  PulseThemeProvider,
  Button,
  AdaptiveMenu,
  TreeView,
  TransferList,
  InlineEdit,
  DataGrid,
  FormPage,
  ColorSelector,
  ElectronicSignature,
  ReferenceIcon,
  referenceIconNames,
} from "@orrb/pulse";
import { PieChart, BoxPlot, GanttChart } from "@orrb/pulse-charts";
const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
};
const mount = (children: React.ReactNode) =>
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <PulseThemeProvider reducedMotion>{children}</PulseThemeProvider>
    </SafeAreaProvider>,
  );
test("children-style button and compatible size invoke one callback; loading blocks it", () => {
  const action = jest.fn();
  const root = mount(
    <Button size="medium" variant="contained" onClick={action}>
      Book Ride
    </Button>,
  );
  fireEvent.press(screen.getByRole("button", { name: "Book Ride" }));
  expect(action).toHaveBeenCalledTimes(1);
  root.unmount();
  mount(
    <Button loading onPress={action}>
      Book Ride
    </Button>,
  );
  expect(
    screen.getByRole("button", { name: "Book Ride" }).props.accessibilityState
      .busy,
  ).toBe(true);
  fireEvent.press(screen.getByRole("button", { name: "Book Ride" }));
  expect(action).toHaveBeenCalledTimes(1);
});
test("adaptive menu supports grouped selection and select all excluding disabled", () => {
  const changed = jest.fn();
  mount(
    <AdaptiveMenu
      variant="group"
      enableCheckbox
      enableSearch
      enableSelectAll
      options={[
        {
          title: "Commutes",
          options: [
            { label: "Morning", value: "am" },
            { label: "Evening", value: "pm", disabled: true },
          ],
        },
      ]}
      onChange={changed}
    />,
  );
  fireEvent.press(
    screen.getByRole("button", { name: "Select all visible options" }),
  );
  expect(changed).toHaveBeenLastCalledWith(["am"]);
  fireEvent.changeText(screen.getByLabelText("Search options"), "No match");
  expect(screen.getByText("No matching options")).toBeTruthy();
});
test("tree expands child nodes and reports selection", () => {
  const change = jest.fn();
  mount(
    <TreeView
      searchable={false}
      items={[
        {
          id: "route",
          label: "Saved routes",
          children: [{ id: "morning", label: "Morning" }],
        },
      ]}
      onSelectedItemsChange={change}
    />,
  );
  fireEvent.press(screen.getByRole("button", { name: "Expand Saved routes" }));
  fireEvent.press(screen.getByRole("button", { name: "Morning" }));
  expect(change).toHaveBeenCalledWith(["morning"]);
});
test("transfer list moves only selected enabled options", () => {
  const change = jest.fn();
  mount(
    <TransferList
      options={[
        { value: "a", label: "Morning" },
        { value: "b", label: "Evening" },
      ]}
      defaultValue={["b"]}
      onChange={change}
    />,
  );
  fireEvent.press(screen.getByRole("checkbox", { name: "Morning" }));
  fireEvent.press(screen.getByRole("button", { name: "Add ↓" }));
  expect(change).toHaveBeenLastCalledWith(["b", "a"]);
  fireEvent.press(screen.getByRole("checkbox", { name: "Evening" }));
  fireEvent.press(screen.getByRole("button", { name: "Remove ↑" }));
  expect(change).toHaveBeenLastCalledWith(["a"]);
});
test("inline edit persists draft through onSave", () => {
  const save = jest.fn();
  mount(<InlineEdit defaultValue="Gate 1" onSave={save} />);
  fireEvent.press(screen.getByRole("button", { name: "Edit" }));
  fireEvent.changeText(screen.getByPlaceholderText("Edit value"), "Gate 2");
  fireEvent.press(screen.getByRole("button", { name: "Save" }));
  expect(save).toHaveBeenCalledWith("Gate 2");
  expect(screen.getByText("Gate 2")).toBeTruthy();
});
test("mobile grid filters by search and paginates", () => {
  mount(
    <DataGrid
      columns={[{ key: "route", label: "Route" }]}
      rows={[
        { id: "a", route: "Morning" },
        { id: "b", route: "Evening" },
      ]}
      pageSize={1}
      sortable={false}
    />,
  );
  expect(screen.getByText("Morning")).toBeTruthy();
  fireEvent.press(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText("Evening")).toBeTruthy();
  fireEvent.changeText(screen.getByLabelText("Search records"), "Morning");
  expect(screen.getByText("Morning")).toBeTruthy();
  expect(screen.queryByText("Evening")).toBeNull();
});
test("form prevents invalid submission and forwards validated values", async () => {
  const submit = jest.fn();
  mount(
    <FormPage
      title="Ride"
      fields={[{ key: "pickup", label: "Pickup", required: true }]}
      onSubmit={submit}
    />,
  );
  fireEvent.press(screen.getByRole("button", { name: "Save" }));
  expect(screen.getByText("Required field")).toBeTruthy();
  expect(submit).not.toHaveBeenCalled();
  fireEvent.changeText(screen.getByLabelText("Pickup *"), "Gate 2");
  fireEvent.press(screen.getByRole("button", { name: "Save" }));
  await waitFor(() =>
    expect(submit).toHaveBeenCalledWith({ pickup: "Gate 2" }),
  );
});
test("colour selector rejects malformed input and emits valid hex", () => {
  const change = jest.fn();
  mount(<ColorSelector onChange={change} />);
  fireEvent.changeText(screen.getByLabelText("Hex colour"), "#bogus");
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByText("Enter a valid hex colour")).toBeTruthy();
  fireEvent.changeText(screen.getByLabelText("Hex colour"), "#ABCDEF");
  expect(change).toHaveBeenCalledWith("#ABCDEF");
});
test("electronic signature cannot claim success when service rejects", async () => {
  const verify = jest.fn(async () => false);
  const signed = jest.fn();
  mount(
    <ElectronicSignature signer="Ananya" onVerify={verify} onSigned={signed} />,
  );
  fireEvent.changeText(screen.getByLabelText("Reason"), "Reviewed");
  fireEvent.changeText(screen.getByLabelText("Verify password"), "example");
  fireEvent.press(screen.getByRole("button", { name: "Verify and confirm" }));
  await waitFor(() =>
    expect(
      screen.getByText("Verification failed. Check your credentials."),
    ).toBeTruthy(),
  );
  expect(signed).not.toHaveBeenCalled();
});
test.each(referenceIconNames)(
  "%s has a named wrapper and valid SVG rendering",
  (name) => {
    expect(typeof (Pulse as unknown as Record<string, unknown>)[name]).toBe(
      "function",
    );
    const root = mount(<ReferenceIcon name={name} label={name} />);
    expect(root.toJSON()).toBeTruthy();
    root.unmount();
  },
);
test("chart data summaries expose real values", () => {
  mount(
    <>
      <PieChart
        data={[
          { label: "Morning", value: 3 },
          { label: "Evening", value: 1 },
        ]}
      />
      <BoxPlot
        data={[{ label: "Mon", min: 1, q1: 2, median: 4, q3: 6, max: 8 }]}
      />
      <GanttChart tasks={[{ id: "1", label: "Commute", start: 1, end: 3 }]} />
    </>,
  );
  expect(screen.getByText("Morning 75%, Evening 25%")).toBeTruthy();
  expect(screen.getByText("Mon: 1, 2, 4, 6, 8")).toBeTruthy();
  expect(screen.getByText("Commute: 1–3 hours")).toBeTruthy();
});
