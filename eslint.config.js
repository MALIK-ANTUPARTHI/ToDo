import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import prettierPlugin from "eslint-plugin-prettier";

export default defineConfig([
  // TypeScript recommended rules (already adds @typescript-eslint plugin)
  tseslint.configs.recommended,
  
  // Ignore compiled output and environment files
  {
    ignores: ["dist", "node_modules"],
  },
  // Custom project-specific setup
  { 

    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      // Prettier integration
      "prettier/prettier": "error",

      //Warn on unused variables
      "@typescript-eslint/no-unused-vars": ["warn"],

      //Warn on "any" type
     // "@typescript-eslint/no-explicit-any": ["warn"],
     "@typescript-eslint/no-explicit-any": "off",

      //Always import types properly
      "@typescript-eslint/consistent-type-imports": ["error", { "prefer": "type-imports" }],

      //Use === and always wrap blocks in curly braces
      "eqeqeq": ["error", "always"],
      "curly": ["error", "all"],

      "padding-line-between-statements": [
        "error",
          { "blankLine": "always", "prev": "block-like", "next": "*" },
      ]
    },
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module",
      globals: {
        process: "readonly",
        console: "readonly",
      }
    }
  }
]);
