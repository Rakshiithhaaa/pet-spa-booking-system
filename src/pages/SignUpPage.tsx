import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { CornerNav } from '../components/CornerNav'

export function SignUpPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [agree, setAgree] = useState(false)
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const nameError = useMemo(() => {
    if (!touched.fullName) return null
    if (!fullName.trim()) return 'Full name is required.'
    if (fullName.trim().length < 2) return 'Please enter your full name.'
    return null
  }, [fullName, touched.fullName])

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

  const confirmError = useMemo(() => {
    if (!touched.confirmPassword) return null
    if (!confirmPassword) return 'Please confirm your password.'
    if (confirmPassword !== password) return 'Passwords do not match.'
    return null
  }, [confirmPassword, password, touched.confirmPassword])

  const agreeError = useMemo(() => {
    if (!touched.agree) return null
    return agree ? null : 'Please accept the terms to continue.'
  }, [agree, touched.agree])

  const canSubmit =
    !nameError &&
    !emailError &&
    !passwordError &&
    !confirmError &&
    !agreeError &&
    fullName &&
    email &&
    password &&
    confirmPassword &&
    agree

  return (
    <AuthShell subtitle="Book spa services faster by saving your info and your pet’s details.">
      <CornerNav backTo="/login" backLabel="Back" nextTo="/pet-details" nextLabel="Next" />
      <div className="text-left">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Create new account
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-brand-700 hover:text-brand-800"
          >
            Login
          </Link>
        </p>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          setTouched({
            fullName: true,
            email: true,
            password: true,
            confirmPassword: true,
            agree: true,
          })
          if (!canSubmit) return
          navigate('/pet-details')
        }}
      >
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Full name
          </label>
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
          />
          {nameError ? (
            <p className="mt-1 text-sm text-rose-600">{nameError}</p>
          ) : null}
        </div>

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
            autoComplete="new-password"
            placeholder="At least 8 characters"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
          />
          {passwordError ? (
            <p className="mt-1 text-sm text-rose-600">{passwordError}</p>
          ) : null}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Confirm password
          </label>
          <input
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))}
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Re-enter password"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
          />
          {confirmError ? (
            <p className="mt-1 text-sm text-rose-600">{confirmError}</p>
          ) : null}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              onBlur={() => setTouched((t) => ({ ...t, agree: true }))}
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-600"
            />
            <span className="text-sm text-slate-700">
              I agree to the <span className="font-semibold">Terms</span> and{' '}
              <span className="font-semibold">Privacy Policy</span>.
            </span>
          </label>
          {agreeError ? (
            <p className="mt-2 text-sm text-rose-600">{agreeError}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-900/20 transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          Create account
        </button>
      </form>
    </AuthShell>
  )
}

