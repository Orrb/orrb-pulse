import type { Meta, StoryObj } from "@storybook/react-native";
import { IconCatalogue } from "@orrb/pulse";
import type { IconCategory } from "@orrb/pulse-icons";

const meta = {
  title: "Icons/Categories",
  id: "icons-categories",
  component: IconCatalogue,
  tags: ["!autodocs"],
} satisfies Meta<typeof IconCatalogue>;
export default meta;
type Story = StoryObj<typeof meta>;
const category = (initialCategory: IconCategory): Story => ({
  name: initialCategory,
  args: { initialCategory },
});
export const Navigation = category("Navigation");
export const Actions = category("Actions");
export const Transportation = category("Transportation");
export const Communication = category("Communication");
export const Location = category("Location");
export const People = category("People");
export const Status = category("Status");
export const Safety = category("Safety");
export const Finance = category("Finance");
export const Time = category("Time");
export const Devices = category("Devices");
export const Media = category("Media");
export const Files = category("Files");
export const Charts = category("Charts & data");
export const TextAndLayout = category("Text & layout");
export const Workflow = category("Workflow");
export const Shapes = category("Shapes & objects");
