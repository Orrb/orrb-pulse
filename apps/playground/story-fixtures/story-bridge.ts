import React from "react";
/** Connects a story to Storybook Controls and Actions; absent on native. */
export type StoryBridge = {
  update: (args: Record<string, unknown>) => void;
  log: (name: string, values: unknown[]) => void;
};
export const StoryBridgeContext = React.createContext<StoryBridge | null>(null);
