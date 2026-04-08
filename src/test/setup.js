// Vitest test setup
import { vi } from 'vitest'

// Mock window.bootstrap for Bootstrap modals
global.bootstrap = {
  Modal: vi.fn(),
  Collapse: vi.fn()
}

// Mock window for DOM tests
global.window = global.window || {}
