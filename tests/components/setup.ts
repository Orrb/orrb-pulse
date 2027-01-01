import { jest } from "@jest/globals";
jest.mock("expo-video", () => {
  const React = require("react");
  const { View } = require("react-native");
  return {
    useVideoPlayer: (_source: unknown, setup?: (player: unknown) => void) => {
      const ref = React.useRef(null);
      if (!ref.current) {
        const p = {
          playing: false,
          status: "readyToPlay",
          loop: false,
          muted: false,
          currentTime: 0,
          play: jest.fn(),
          pause: jest.fn(),
          addListener: () => ({ remove: jest.fn() }),
        };
        setup?.(p);
        ref.current = p;
      }
      return ref.current;
    },
    VideoView: (props: Record<string, unknown>) =>
      React.createElement(View, props),
  };
});
jest.mock("expo-image-manipulator", () => ({
  SaveFormat: { JPEG: "jpeg" },
  manipulateAsync: jest.fn(async () => ({
    uri: "file:///cropped.jpg",
    width: 80,
    height: 80,
  })),
}));
jest.mock("expo-blur", () => {
  const React = require("react");
  const { View } = require("react-native");
  return {
    BlurView: (props: Record<string, unknown>) =>
      React.createElement(View, props),
  };
});
jest.mock("@react-native-community/datetimepicker", () => {
  const React = require("react");
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: (props: Record<string, unknown>) =>
      React.createElement(View, props),
  };
});
