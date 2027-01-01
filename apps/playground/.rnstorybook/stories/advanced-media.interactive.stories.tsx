import React from "react";
import { Platform } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native";
import {
  DraggableItem,
  PinchToZoom,
  ImageCropper,
  VideoPreview,
  Surface,
  Text,
  Stack,
  Caption,
  Button,
} from "@orrb/pulse";
import { mediaSampleUri } from "../../story-fixtures/media";
const meta = {
  title: "Media & location/Media/Interactive examples",
  id: "mobile-media-interactive-examples",
  parameters: { layout: "fullscreen" },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;
export const Drag: Story = {
  render: () => (
    <DraggableItem
      style={{ height: 150 }}
      bounds={{ minX: -90, maxX: 90, minY: -40, maxY: 40 }}
    >
      <Surface>
        <Text>Move me</Text>
      </Surface>
    </DraggableItem>
  ),
};
export const Zoom: Story = {
  render: () => <PinchToZoom source={{ uri: mediaSampleUri }} />,
};
function CropExample() {
  const [uri, setUri] = React.useState(mediaSampleUri);
  const [result, setResult] = React.useState("");
  return (
    <Stack>
      <ImageCropper
        uri={uri}
        aspectRatio={1}
        onCrop={(r) => {
          setUri(r.uri);
          setResult(r.width + " × " + r.height);
        }}
        onError={setResult}
      />
      <Caption>{result}</Caption>
      <Button
        label="Restore sample"
        onPress={() => setUri(mediaSampleUri)}
        variant="outline"
      />
    </Stack>
  );
}
export const Crop: Story = { render: () => <CropExample /> };
export const Video: Story = {
  render: () => (
    <VideoPreview
      title="Local playback test"
      source={
        Platform.OS === "web"
          ? "./media/media-sample.mp4"
          : require("../../assets/media-sample.mp4")
      }
      muted
    />
  ),
};
