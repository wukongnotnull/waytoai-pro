/**
 * @fileoverview Supabase 客户端测试
 * @description TDD RED阶段 - 测试 Supabase 客户端初始化和配置
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

// Mock the @supabase/supabase-js module
vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn((url, key) => ({
    url,
    key,
    auth: {
      signUp: vi.fn(),
      signInWithOtp: vi.fn(),
      signInWithPassword: vi.fn(),
      signOut: vi.fn(),
      getSession: vi.fn(),
      onAuthStateChange: vi.fn()
    }
  }))
}))

describe('Supabase 客户端', () => {
  let supabase

  beforeEach(async () => {
    vi.clearAllMocks()
    // 动态导入以获取新的模块实例
    const { getSupabaseClient } = await import('./supabase.js')
    supabase = getSupabaseClient()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('初始化 - getSupabaseClient', () => {
    it('应该返回 Supabase 客户端实例', () => {
      expect(supabase).toBeDefined()
      expect(supabase.auth).toBeDefined()
    })

    it('应该使用正确的环境变量配置', () => {
      expect(supabase.url).toBe(import.meta.env.VITE_SUPABASE_URL)
      expect(supabase.key).toBe(import.meta.env.VITE_SUPABASE_ANON_KEY)
    })
  })

  describe('注册功能 - signUp', () => {
    it('应该调用 supabase.auth.signUp 进行邮箱注册', async () => {
      const email = 'test@example.com'
      const password = 'Password123'
      const { data, error } = await supabase.auth.signUp({
        email,
        password
      })

      expect(supabase.auth.signUp).toHaveBeenCalledWith({
        email,
        password
      })
      expect(error).toBeNull()
    })

    it('应该返回用户会话信息', async () => {
      const mockSession = {
        access_token: 'mock-token',
        refresh_token: 'mock-refresh',
        user: { id: '123', email: 'test@example.com' }
      }
      supabase.auth.signUp.mockResolvedValue({
        data: { session: mockSession, user: mockSession.user },
        error: null
      })

      const result = await supabase.auth.signUp({
        email: 'test@example.com',
        password: 'Password123'
      })

      expect(result.data.session).toBeDefined()
      expect(result.data.user.email).toBe('test@example.com')
    })
  })

  describe('邮箱验证 - verifyEmail', () => {
    it('应该支持邮箱验证链接发送', async () => {
      const email = 'test@example.com'
      const { error } = await supabase.auth.signUp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`
        }
      })

      expect(error).toBeNull()
    })
  })

  describe('认证状态监听 - onAuthStateChange', () => {
    it('应该能够注册认证状态变化监听器', () => {
      const callback = vi.fn()
      const { data } = supabase.auth.onAuthStateChange(callback)

      expect(supabase.auth.onAuthStateChange).toHaveBeenCalledWith(callback)
      expect(data).toBeDefined()
    })
  })
})
