import tseslint from "typescript-eslint";
export default [
  {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      "**/.expo/**",
      "**/coverage/**",
      "**/storybook-dist/**",
      "**/storybook-web-dist/**",
      "**/storybook-public/**",
      "**/storybook.requires.ts",
    ],
  },
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    files: [
      "**/*.js",
      "**/*.mjs",
      "**/*.cjs",
      "**/App.tsx",
      "**/advanced-media.interactive.stories.tsx",
      "tests/components/setup.ts",
    ],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
];
