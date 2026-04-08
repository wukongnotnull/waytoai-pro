/**
 * @fileoverview 注册模态框组件测试
 * @description TDD RED阶段 - 测试注册模态框的 UI 交互和功能
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

// Mock dependencies
vi.mock('../../lib/supabase.js', () => ({
  getSupabaseClient: vi.fn(() => ({
    auth: {
      signUp: vi.fn(),
      onAuthStateChange: vi.fn(() => ({ data: { unsubscribe: vi.fn() } }))
    }
  }))
}))

describe('注册模态框组件', () => {
  let registerModal
  let mockSupabase

  beforeEach(async () => {
    vi.clearAllMocks()

    // 模拟 DOM 环境
    document.body.innerHTML = `
      <div id="registerModal" class="modal fade" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">注册</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
              <form id="registerForm">
                <div class="mb-3">
                  <label for="registerEmail" class="form-label">邮箱</label>
                  <input type="email" class="form-control" id="registerEmail" required>
                  <div class="invalid-feedback" id="emailError"></div>
                </div>
                <div class="mb-3">
                  <label for="registerPassword" class="form-label">密码</label>
                  <input type="password" class="form-control" id="registerPassword" required>
                  <div class="invalid-feedback" id="passwordError"></div>
                </div>
                <div class="mb-3">
                  <label for="registerConfirmPassword" class="form-label">确认密码</label>
                  <input type="password" class="form-control" id="registerConfirmPassword" required>
                  <div class="invalid-feedback" id="confirmPasswordError"></div>
                </div>
                <button type="submit" class="btn btn-primary w-100">注册</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `

    // 动态导入组件
    const { RegisterModal } = await import('./RegisterModal.js')
    registerModal = new RegisterModal()
    registerModal.init()

    // 获取 mock supabase
    const { getSupabaseClient } = await import('../../lib/supabase.js')
    mockSupabase = getSupabaseClient()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  describe('初始化 - init()', () => {
    it('应该绑定表单提交事件', () => {
      const form = document.getElementById('registerForm')
      const submitHandler = vi.fn()
      form.addEventListener('submit', submitHandler)

      const submitEvent = new Event('submit', { bubbles: true })
      form.dispatchEvent(submitEvent)

      expect(submitHandler).toHaveBeenCalled()
    })

    it('应该获取表单元素引用', () => {
      expect(registerModal.form).toBeDefined()
      expect(registerModal.emailInput).toBeDefined()
      expect(registerModal.passwordInput).toBeDefined()
      expect(registerModal.confirmPasswordInput).toBeDefined()
    })
  })

  describe('表单验证 - validateForm()', () => {
    it('应该验证有效的邮箱格式', () => {
      const emailInput = document.getElementById('registerEmail')
      emailInput.value = 'test@example.com'

      const isValid = registerModal.validateEmail()
      expect(isValid).toBe(true)
      expect(emailInput.classList.contains('is-invalid')).toBe(false)
    })

    it('应该在邮箱无效时显示错误', () => {
      const emailInput = document.getElementById('registerEmail')
      const emailError = document.getElementById('emailError')
      emailInput.value = 'invalid-email'

      const isValid = registerModal.validateEmail()

      expect(isValid).toBe(false)
      expect(emailInput.classList.contains('is-invalid')).toBe(true)
      expect(emailError.textContent).toBeTruthy()
    })

    it('应该验证密码强度', () => {
      const passwordInput = document.getElementById('registerPassword')

      // 弱密码
      passwordInput.value = 'weak'
      let isValid = registerModal.validatePassword()
      expect(isValid).toBe(false)

      // 强密码
      passwordInput.value = 'Password123'
      isValid = registerModal.validatePassword()
      expect(isValid).toBe(true)
    })

    it('应该验证两次密码输入一致', () => {
      const passwordInput = document.getElementById('registerPassword')
      const confirmInput = document.getElementById('registerConfirmPassword')

      passwordInput.value = 'Password123'
      confirmInput.value = 'Password123'

      let isValid = registerModal.validatePasswordMatch()
      expect(isValid).toBe(true)

      confirmInput.value = 'DifferentPass123'
      isValid = registerModal.validatePasswordMatch()
      expect(isValid).toBe(false)
    })
  })

  describe('注册提交 - handleSubmit()', () => {
    it('应该调用 Supabase signUp API', async () => {
      mockSupabase.auth.signUp.mockResolvedValue({
        data: { user: { email: 'test@example.com' }, session: {} },
        error: null
      })

      // 填充有效表单数据
      document.getElementById('registerEmail').value = 'test@example.com'
      document.getElementById('registerPassword').value = 'Password123'
      document.getElementById('registerConfirmPassword').value = 'Password123'

      await registerModal.handleSubmit()

      expect(mockSupabase.auth.signUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'Password123'
      })
    })

    it('应该在注册成功后显示成功消息', async () => {
      mockSupabase.auth.signUp.mockResolvedValue({
        data: { user: { email: 'test@example.com' }, session: {} },
        error: null
      })

      document.getElementById('registerEmail').value = 'test@example.com'
      document.getElementById('registerPassword').value = 'Password123'
      document.getElementById('registerConfirmPassword').value = 'Password123'

      await registerModal.handleSubmit()

      const alertContainer = document.querySelector('.alert-success')
      expect(alertContainer).toBeTruthy()
      expect(alertContainer.textContent).toContain('注册成功')
    })

    it('应该在注册失败时显示错误消息', async () => {
      mockSupabase.auth.signUp.mockResolvedValue({
        data: null,
        error: { message: '该邮箱已被注册' }
      })

      document.getElementById('registerEmail').value = 'existing@example.com'
      document.getElementById('registerPassword').value = 'Password123'
      document.getElementById('registerConfirmPassword').value = 'Password123'

      await registerModal.handleSubmit()

      const alertContainer = document.querySelector('.alert-danger')
      expect(alertContainer).toBeTruthy()
      expect(alertContainer.textContent).toContain('该邮箱已被注册')
    })

    it('应该在注册过程中禁用提交按钮', async () => {
      mockSupabase.auth.signUp.mockImplementation(async () => {
        await new Promise(resolve => setTimeout(resolve, 100))
        return { data: {}, error: null }
      })

      document.getElementById('registerEmail').value = 'test@example.com'
      document.getElementById('registerPassword').value = 'Password123'
      document.getElementById('registerConfirmPassword').value = 'Password123'

      const submitButton = registerModal.form.querySelector('button[type="submit"]')

      const submitPromise = registerModal.handleSubmit()
      expect(submitButton.disabled).toBe(true)

      await submitPromise
      expect(submitButton.disabled).toBe(false)
    })
  })

  describe('UI 交互', () => {
    it('应该在输入时清除之前的错误状态', () => {
      const emailInput = document.getElementById('registerEmail')
      emailInput.classList.add('is-invalid')

      emailInput.value = 'valid@email.com'
      emailInput.dispatchEvent(new Event('input', { bubbles: true }))

      expect(emailInput.classList.contains('is-invalid')).toBe(false)
    })

    it('应该清空表单并关闭模态框', () => {
      document.getElementById('registerEmail').value = 'test@example.com'
      document.getElementById('registerPassword').value = 'Password123'

      registerModal.resetForm()

      expect(document.getElementById('registerEmail').value).toBe('')
      expect(document.getElementById('registerPassword').value).toBe('')

      // 验证模态框关闭
      const modal = document.getElementById('registerModal')
      expect(modal.classList.contains('show')).toBe(false)
    })
  })
})
