import type { ReactNode } from 'react'

export function AuthShell(props: {
  title?: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <div className="min-h-screen">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-600 to-sky-400" />
        <div className="absolute inset-0 opacity-25 [background:radial-gradient(circle_at_20%_20%,white_0,transparent_42%),radial-gradient(circle_at_80%_0%,white_0,transparent_36%),radial-gradient(circle_at_70%_80%,white_0,transparent_46%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(circle,rgba(255,255,255,0.9)_2px,transparent_2px)] [background-size:28px_28px] [background-position:0_0]" />

        <div className="relative mx-auto flex min-h-screen max-w-6xl items-stretch px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div className="text-left text-white">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium ring-1 ring-white/20 backdrop-blur">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-4 w-4 fill-white"
                  >
                    <path d="M7.25 10.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm9.5 0a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM9 6.5a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm14 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM12 20.75c-3.2 0-6.75-1.9-6.75-5.1 0-2.1 1.35-3.2 3-3.2.9 0 1.7.25 2.35.7.45.3 1.05.3 1.5 0 .65-.45 1.45-.7 2.35-.7 1.65 0 3 1.1 3 3.2 0 3.2-3.55 5.1-6.75 5.1Z" />
                  </svg>
                </span>
                <span className="tracking-wide">PET SPA BOOKING SYSTEM</span>
              </div>
              {props.title ? (
                <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {props.title}
                </h1>
              ) : (
                <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                  Grooming & Spa — made simple.
                </h1>
              )}
              {props.subtitle ? (
                <p className="mt-4 max-w-xl text-base/7 text-white/90">
                  {props.subtitle}
                </p>
              ) : (
                <p className="mt-4 max-w-xl text-base/7 text-white/90">
                  Keep everything in one place: your pets, your bookings, and your
                  preferred services.
                </p>
              )}

              <div className="mt-8 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                  <div className="text-sm font-semibold">Easy booking</div>
                  <div className="mt-1 text-sm text-white/85">
                    Save pets, services, and preferred times.
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
                  <div className="text-sm font-semibold">Secure account</div>
                  <div className="mt-1 text-sm text-white/85">
                    Your details stay protected.
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl shadow-slate-900/20 ring-1 ring-black/5 sm:p-8">
                {props.children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

