import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    // Bound real Chromium fixture concurrency locally and in both CI Node jobs.
    maxWorkers: 2,
  },
})
