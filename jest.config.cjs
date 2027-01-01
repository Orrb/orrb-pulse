module.exports = {
  preset: "jest-expo",
  testMatch: ["<rootDir>/tests/components/**/*.test.tsx"],
  setupFilesAfterEnv: ["<rootDir>/tests/components/setup.ts"],
  moduleNameMapper: {
    "^@orrb/pulse-icons$": "<rootDir>/packages/icons/src/index.ts",
    "^@orrb/pulse$": "<rootDir>/packages/pulse/src/index.ts",
    "^@orrb/pulse-designkit$": "<rootDir>/packages/design-kit/src/index.ts",
    "^@orrb/pulse-rides$": "<rootDir>/packages/ride-components/src/index.ts",
    "^@orrb/pulse-charts$": "<rootDir>/packages/charts/src/index.ts",
  },
  testTimeout: 10000,
  maxWorkers: 2,
};
