import { Link } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { loadLastBooking, loadPetDetails } from '../lib/checkout'
import type { PackageId } from '../lib/checkout'
import { CornerNav } from '../components/CornerNav'
import { TopBar } from '../components/TopBar'

const PACKAGE_NAME: Record<PackageId, string> = {
  haircut: 'Only Hair Cut',
  'haircut-bath': 'Haircut + Bath (incl. nail trimming)',
  coloring: 'Colouring (temporary)',
  'premium-spa': 'Premium Spa',
}

function formatLocal(dt: Date) {
  return dt.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function SuccessPage() {
  const receipt = loadLastBooking()
  const pet = loadPetDetails()

  const start = receipt ? new Date(receipt.startAt) : null
  const done = receipt ? new Date(receipt.estimatedDoneAt) : null

  return (
    <AuthShell
      title="Payment successful"
      subtitle="Your booking is confirmed. Save your ticket details below."
    >
      <TopBar homeTo="/packages" />
      <CornerNav backTo="/packages" backLabel="Back" nextTo="/packages" nextLabel="Next" />
      {!receipt ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm">
          <div className="text-sm font-extrabold text-slate-900">
            No booking found
          </div>
          <div className="mt-1 text-sm text-slate-600">
            Please go to Packages and proceed to billing again.
          </div>
          <div className="mt-4">
            <Link
              to="/packages"
              className="inline-flex rounded-xl bg-brand-700 px-4 py-3 text-sm font-extrabold text-white hover:bg-brand-800"
            >
              Go to Packages
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 text-left">
          <div className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wide text-violet-700/80">
                  Booking ticket
                </div>
                <div className="mt-1 text-xl font-extrabold text-slate-900">
                  {receipt.bookingId}
                </div>
                <div className="mt-1 text-sm font-semibold text-violet-700">
                  PET SPA BOOKING SYSTEM
                </div>
              </div>
              <div className="rounded-2xl bg-white/70 px-3 py-2 text-xs font-extrabold text-violet-700 ring-1 ring-violet-200 backdrop-blur">
                SUCCESS
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-violet-200">
                <div className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  Date & time
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {start ? formatLocal(start) : '-'}
                </div>
                <div className="mt-2 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  Estimated completion
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {done ? formatLocal(done) : '-'}
                </div>
              </div>

              <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-violet-200">
                <div className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  Customer
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {pet?.ownerName ?? '-'}
                </div>
                <div className="text-sm text-slate-700">{pet?.phone ?? '-'}</div>
                <div className="mt-2 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  Pet
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {pet ? `${pet.petName} • ${pet.breed}` : '-'}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-white/70 p-4 ring-1 ring-violet-200">
              <div className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                Payment
              </div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">
                {receipt.paymentMethod === 'cash' ? 'Cash' : 'UPI'}
              </div>
              {receipt.paymentMethod === 'upi' && receipt.upiId ? (
                <div className="text-sm text-slate-700">{receipt.upiId}</div>
              ) : null}
            </div>

            <div className="mt-4 rounded-2xl bg-white/70 p-4 ring-1 ring-violet-200">
              <div className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                Packages
              </div>
              <div className="mt-2 divide-y divide-violet-200/60">
                {receipt.items.map((x) => (
                  <div
                    key={x.packageId}
                    className="flex items-start justify-between gap-3 py-2"
                  >
                    <div className="text-sm font-extrabold text-slate-900">
                      {PACKAGE_NAME[x.packageId]}
                      <span className="ml-2 text-sm font-semibold text-slate-600">
                        × {x.quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-white/70 p-4 ring-1 ring-violet-200">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-700">Subtotal</span>
                <span className="font-extrabold text-slate-900">₹{receipt.subtotal}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-slate-700">
                  Discount {receipt.longTermCustomer ? '(long-term)' : ''}
                </span>
                <span className="font-extrabold text-emerald-700">
                  -₹{receipt.discount}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-base">
                <span className="font-extrabold text-slate-900">Total paid</span>
                <span className="font-extrabold text-slate-900">₹{receipt.total}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-900 shadow-sm hover:bg-slate-50"
            >
              Book another package
            </Link>
            <div className="text-sm font-semibold text-slate-600">
              Use <span className="font-extrabold">Sign out</span> (top-right) to
              switch accounts.
            </div>
          </div>
        </div>
      )}
    </AuthShell>
  )
}

