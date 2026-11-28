import { useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import API_URL from '../config/api'
import './Login.css'

export function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!token) {
      setError('This password reset link is missing its token. Please request a new link.')
      return
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, password }),
      })

      const responseBody = await response.json().catch(() => null)

      if (!response.ok) {
        const message = Array.isArray(responseBody?.message)
          ? responseBody.message.join(' ')
          : responseBody?.message

        throw new Error(
          message || 'This reset link may have expired or already been used. Please request a new one.',
        )
      }

      setSuccess(true)
      setPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reset your password. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="login-page">
      <header className="login-header">
        <p className="login-eyebrow type-body-2">ACCOUNT SECURITY</p>

        <h1 className="login-title type-header">Reset Password</h1>

        <p className="login-description type-body-2">
          Choose a new password for your SIDA account.
        </p>
      </header>

      <div className="login-form">
        {success ? (
          <>
            <p role="status" className="login-success type-body-2">
              Your password has been successfully updated. You can now sign in
              using your new password.
            </p>

            <Link to="/login" className="login-submit type-body-1">
              Return to Login
            </Link>
          </>
        ) : !token ? (
          <>
            <p role="alert" className="login-error type-body-2">
              This password reset link is invalid because it does not contain
              a reset token.
            </p>

            <Link to="/login" className="login-text-button type-body-2">
                Return to Login
            </Link>
          </>
        ) : (
          <form onSubmit={handleSubmit} className="reset-password-form">
            <label className="login-field" htmlFor="new-password">
              <span className="login-label type-subheading-4">
                New Password
              </span>

              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                placeholder="Enter a new password"
                minLength={8}
                maxLength={128}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="login-input type-body-2"
              />
            </label>

            <label className="login-field" htmlFor="confirm-password">
              <span className="login-label type-subheading-4">
                Confirm New Password
              </span>

              <input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter your new password"
                minLength={8}
                maxLength={128}
                required
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="login-input type-body-2"
              />
            </label>

            {error && (
              <p role="alert" className="login-error type-body-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="login-submit type-body-1"
            >
              {isSubmitting ? 'Updating Password...' : 'Update Password'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}