{
  "testEnvironment": "node",
  "roots": [
    "<rootDir>/src"
  ],
  "testMatch": [
    "**/__tests__/**/*.js",
    "**/?(*.)+(spec|test).js"
  ],
  "collectCoverageFrom": [
    "src/**/*.{js,jsx,ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/node_modules/**"
  ],
  "coverageDirectory": "<rootDir>/coverage",
  "coverageReporters": [
    "text",
    "lcov",
    "html"
  ]
}