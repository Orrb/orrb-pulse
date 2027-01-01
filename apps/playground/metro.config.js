const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");
const {
  withStorybook,
} = require("@storybook/react-native/metro/withStorybook");
const enabled = true;
process.env.STORYBOOK_DISABLE_TELEMETRY = "1";
module.exports = withStorybook(getDefaultConfig(__dirname), {
  enabled,
  configPath: path.resolve(__dirname, ".rnstorybook"),
});
