import { Link } from 'react-router-dom'

export function CornerNav(props: {
  backTo?: string
  backLabel?: string
  nextTo?: string
  nextLabel?: string
  nextDisabled?: boolean
}) {
  return (
    <>
      {props.backTo ? (
        <div className="fixed bottom-4 left-4 z-40">
          <Link
            to={props.backTo}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/80 px-4 py-2 text-sm font-extrabold text-slate-900 shadow-lg shadow-slate-900/10 ring-1 ring-black/5 backdrop-blur hover:bg-white"
          >
            <span aria-hidden="true">←</span>
            {props.backLabel ?? 'Back'}
          </Link>
        </div>
      ) : null}

      {props.nextTo ? (
        <div className="fixed bottom-4 right-4 z-40">
          {props.nextDisabled ? (
            <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-300 px-4 py-2 text-sm font-extrabold text-slate-600 shadow-lg shadow-slate-900/10 ring-1 ring-black/5">
              {props.nextLabel ?? 'Next'}
              <span aria-hidden="true">→</span>
            </div>
          ) : (
            <Link
              to={props.nextTo}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white shadow-lg shadow-slate-900/20 ring-1 ring-black/5 hover:bg-slate-800"
            >
              {props.nextLabel ?? 'Next'}
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      ) : null}
    </>
  )
}

