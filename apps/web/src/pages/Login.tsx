import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import API_URL from '../config/api'
import './Login.css'

type LoginLocationState = {
  from?: {
    pathname?: string
  }
}

export function Login() {
  const { member, login, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [isRequestingReset, setIsRequestingReset] = useState(false)
  const [resetError, setResetError] = useState<string | null>(null)
  const [resetSuccess, setResetSuccess] = useState<string | null>(null)

  const state = location.state as LoginLocationState | null
  const destination = state?.from?.pathname ?? '/dashboard'

  if (member) {
    return <Navigate to="/dashboard" replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    try {
      await login(email, password)
      navigate(destination, { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to log in. Please try again.',
      )
    }
  }

  async function handleForgotPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setResetError(null)
    setResetSuccess(null)
    setIsRequestingReset(true)

    try {
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: resetEmail.trim() }),
      })

      const responseBody = await response.json().catch(() => null)

      if (!response.ok) {
        const message = Array.isArray(responseBody?.message)
          ? responseBody.message.join(' ')
          : responseBody?.message

        throw new Error(
          message || `Unable to request a password reset (${response.status}).`,
        )
      }

      setResetSuccess(
        responseBody?.message ||
          'If an account exists for that email, a password update link will be sent.',
      )
    } catch (err) {
      setResetError(
        err instanceof Error
          ? err.message
          : 'Unable to request a password reset. Please try again.',
      )
    } finally {
      setIsRequestingReset(false)
    }
  }

  function handleShowForgotPassword() {
    setResetEmail(email)
    setResetError(null)
    setResetSuccess(null)
    setShowForgotPassword(true)
  }

  function handleBackToLogin() {
    setShowForgotPassword(false)
    setResetError(null)
    setResetSuccess(null)
  }

  return (
    <section className="login-page">
      {/* PAGE INTRODUCTION */}
      <header className="login-header">
        <p className="login-eyebrow type-body-2">
          MEMBER ACCESS
        </p>

        <h1 className="login-title type-header">
          {showForgotPassword ? 'Reset Password' : 'Member Login'}
        </h1>

        <p className="login-description type-body-2">
          {showForgotPassword
            ? 'Enter the email address associated with your SIDA account. If an account exists, we will send you a password reset link.'
            : 'Sign in to manage your SIDA profile, submitted work, and assigned commissions.'}
        </p>
      </header>

      {showForgotPassword ? (
        /* FORGOT PASSWORD FORM */
        <form className="login-form" onSubmit={handleForgotPassword}>
          <label className="login-field" htmlFor="reset-email">
            <span className="login-label type-subheading-4">
              Email
            </span>

            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              placeholder="you@houghton.edu"
              required
              value={resetEmail}
              onChange={(event) => setResetEmail(event.target.value)}
              className="login-input type-body-2"
            />
          </label>

          {resetError && (
            <p role="alert" className="login-error type-body-2">
              {resetError}
            </p>
          )}

          {resetSuccess && (
            <p role="status" className="login-success type-body-2">
              {resetSuccess}
            </p>
          )}

          <button
            type="submit"
            disabled={isRequestingReset}
            className="login-submit type-body-1"
          >
            {isRequestingReset ? 'Sending...' : 'Send Reset Link'}
          </button>

          <div className="login-forgot-row">
            <button
              type="button"
              onClick={handleBackToLogin}
              className="login-text-button type-body-2"
            >
              Back to Login
            </button>
          </div>
        </form>
      ) : (
        /* LOGIN FORM */
        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-field" htmlFor="email">
            <span className="login-label type-subheading-4">
              Email
            </span>

            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@houghton.edu"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="login-input type-body-2"
            />
          </label>

          <label className="login-field" htmlFor="password">
            <span className="login-label type-subheading-4">
              Password
            </span>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Your Password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="login-input type-body-2"
            />
          </label>

          <div className="login-forgot-row">
            <button
              type="button"
              onClick={handleShowForgotPassword}
              className="login-text-button type-body-2"
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <p role="alert" className="login-error type-body-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="login-submit type-body-1"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      )}
    </section>
  )
}