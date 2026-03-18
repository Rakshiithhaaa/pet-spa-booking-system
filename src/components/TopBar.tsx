import { Link, useNavigate } from 'react-router-dom'
import { clearSession } from '../lib/checkout'

export function TopBar(props: { homeTo?: string }) {
  const navigate = useNavigate()

  return (
    <div className="-mt-2 mb-5 flex items-center justify-between">
      <Link
        to={props.homeTo ?? '/packages'}
        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-extrabold text-slate-900 shadow-sm hover:bg-slate-50"
        aria-label="Home"
        title="Home"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-slate-900">
          <path d="M12 3.2 2.8 10.7c-.5.4-.6 1.2-.2 1.7.4.5 1.2.6 1.7.2l.7-.6V20c0 .7.6 1.3 1.3 1.3h4.2c.7 0 1.3-.6 1.3-1.3v-4.2h2.4V20c0 .7.6 1.3 1.3 1.3h4.2c.7 0 1.3-.6 1.3-1.3v-7.9l.7.6c.5.4 1.3.3 1.7-.2.4-.5.3-1.3-.2-1.7L12 3.2Z" />
        </svg>
        <span className="hidden sm:inline">Home</span>
      </Link>

      <button
        type="button"
        onClick={() => {
          clearSession()
          navigate('/login', { replace: true })
        }}
        className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-3 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-rose-700"
      >
        Sign out
      </button>
    </div>
  )
}

