import prettier from "eslint-plugin-prettier/recommended";
import js from "@eslint/js";
import globals from "globals";

export default [
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.mocha,
      },
    },
  },
  js.configs.recommended,
  prettier,
  {
    ignores: [".wrangler/**"],
  },
];
