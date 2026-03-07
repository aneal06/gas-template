import googleappsscript from "eslint-plugin-googleappsscript";

export default [
  {
    files: ["**/*.gs", "**/*.js"],
    plugins: {
      googleappsscript,
    },
    languageOptions: {
      globals: {
        ...googleappsscript.environments.googleappsscript.globals,
      },
    },
    rules: {
      "no-undef": "error",
    },
  },
];
