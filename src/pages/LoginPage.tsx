import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { CornerNav } from '../components/CornerNav'

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState<{ email: boolean; password: boolean }>(
    { email: false, password: false },
  )

  const emailError = useMemo(() => {
    if (!touched.email) return null
    if (!email.trim()) return 'Email is required.'
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email address.'
    return null
  }, [email, touched.email])

  const passwordError = useMemo(() => {
    if (!touched.password) return null
    if (!password) return 'Password is required.'
    if (password.length < 8) return 'Password must be at least 8 characters.'
    return null
  }, [password, touched.password])

  const canSubmit = !emailError && !passwordError && email && password

  return (
    <AuthShell subtitle="Login to book appointments and manage your pet’s spa details.">
      <CornerNav nextTo="/pet-details" nextLabel="Next" />
      <div className="text-left">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Login
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          New?{' '}
          <Link
            to="/signup"
            className="font-semibold text-brand-700 hover:text-brand-800"
          >
            Create new account
          </Link>
        </p>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          setTouched({ email: true, password: true })
          if (!canSubmit) return
          navigate('/pet-details')
        }}
      >
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
          />
          {emailError ? (
            <p className="mt-1 text-sm text-rose-600">{emailError}</p>
          ) : null}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="••••••••"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
          />
          {passwordError ? (
            <p className="mt-1 text-sm text-rose-600">{passwordError}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-900/20 transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          Login
        </button>

        <p className="text-center text-xs text-slate-500">
          By logging in, you agree to our{' '}
          <span className="font-medium text-slate-600">Terms</span> and{' '}
          <span className="font-medium text-slate-600">Privacy Policy</span>.
        </p>
      </form>
    </AuthShell>
  )
}

