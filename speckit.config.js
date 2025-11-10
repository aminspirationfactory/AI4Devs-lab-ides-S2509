module.exports = {
  project: {
    name: "LTI Talent Tracking System Frontend",
    version: "0.0.0.001"
  },
  sources: {
    components: "./frontend/src/**/*.{tsx,jsx}",
    types: "./frontend/src/**/*.{ts,js}",
    tests: "./frontend/src/**/*.test.{tsx,jsx}"
  },
  output: {
    format: "json",
    path: "./specs/speckit/ui-spec.json"
  },
  analysis: {
    framework: "react",
    typescript: true,
    extract: {
      props: true,
      state: true,
      events: true,
      apiCalls: true,
      dependencies: true
    }
  }
};

