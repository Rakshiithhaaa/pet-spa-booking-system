import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { clearCart, loadCart, loadPetDetails, saveLastBooking } from '../lib/checkout'
import type { PackageId } from '../lib/checkout'
import { CornerNav } from '../components/CornerNav'
import { TopBar } from '../components/TopBar'

type PackageInfo = {
  id: PackageId
  name: string
  price: number
  durationMins: number
}

const PACKAGE_INFO: Record<PackageId, PackageInfo> = {
  haircut: { id: 'haircut', name: 'Only Hair Cut', price: 399, durationMins: 45 },
  'haircut-bath': {
    id: 'haircut-bath',
    name: 'Haircut + Bath (incl. nail trimming)',
    price: 799,
    durationMins: 90,
  },
  coloring: {
    id: 'coloring',
    name: 'Colouring (temporary)',
    price: 999,
    durationMins: 70,
  },
  'premium-spa': {
    id: 'premium-spa',
    name: 'Premium Spa',
    price: 1499,
    durationMins: 120,
  },
}

function toStartDate(dateStr: string, timeStr: string) {
  // date: yyyy-mm-dd, time: HH:MM
  const [y, m, d] = dateStr.split('-').map(Number)
  const [hh, mm] = timeStr.split(':').map(Number)
  if (!y || !m || !d || Number.isNaN(hh) || Number.isNaN(mm)) return null
  return new Date(y, m - 1, d, hh, mm, 0, 0)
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

export function BillingPage() {
  const navigate = useNavigate()
  const cart = loadCart()
  const pet = loadPetDetails()

  const [date, setDate] = useState(() => {
    const now = new Date()
    const yyyy = now.getFullYear()
    const mm = String(now.getMonth() + 1).padStart(2, '0')
    const dd = String(now.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
  })
  const [time, setTime] = useState('10:00')
  const [longTerm, setLongTerm] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'upi'>('upi')
  const [upiId, setUpiId] = useState('')

  const items = useMemo(() => {
    return cart.map((x) => {
      const info = PACKAGE_INFO[x.packageId]
      return {
        ...x,
        info,
        lineTotal: info.price * x.quantity,
        durationMins: info.durationMins * x.quantity,
      }
    })
  }, [cart])

  const subtotal = useMemo(
    () => items.reduce((sum, x) => sum + x.lineTotal, 0),
    [items],
  )

  const totalDurationMins = useMemo(
    () => items.reduce((sum, x) => sum + x.durationMins, 0),
    [items],
  )

  const discountRate = longTerm ? 0.1 : 0
  const discount = Math.round(subtotal * discountRate)
  const total = Math.max(0, subtotal - discount)

  const start = useMemo(() => toStartDate(date, time), [date, time])
  const estimatedDone = useMemo(() => {
    if (!start) return null
    const dt = new Date(start.getTime())
    dt.setMinutes(dt.getMinutes() + totalDurationMins)
    return dt
  }, [start, totalDurationMins])

  const upiOk =
    paymentMethod === 'cash' ||
    (!!upiId.trim() && /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(upiId.trim()))
  const canPay = items.length > 0 && !!pet && !!start && upiOk

  return (
    <AuthShell
      title="Billing"
      subtitle="Choose date & time, review your order, and confirm billing."
    >
      <TopBar homeTo="/packages" />
      <CornerNav backTo="/packages" backLabel="Back" />
      <div className="flex items-start justify-between gap-4">
        <div className="text-left">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Billing
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            <Link
              to="/packages"
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Back to Packages
            </Link>
          </p>
        </div>
      </div>

      {!pet ? (
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left">
          <div className="text-sm font-extrabold text-amber-900">
            Pet details missing
          </div>
          <div className="mt-1 text-sm text-amber-900/80">
            Please fill your pet details before billing.
          </div>
          <div className="mt-3">
            <Link
              to="/pet-details"
              className="inline-flex rounded-xl bg-amber-600 px-4 py-2 text-sm font-extrabold text-white hover:bg-amber-700"
            >
              Go to Pet Details
            </Link>
          </div>
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-sm font-extrabold text-slate-900">
            Booking date & time
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 focus:border-brand-400 focus:ring-4"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 focus:border-brand-400 focus:ring-4"
              />
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
            <div className="font-bold text-slate-900">Estimated completion</div>
            <div className="mt-1">
              {estimatedDone && start ? (
                <>
                  Starts: <span className="font-semibold">{formatLocal(start)}</span>
                  <br />
                  Estimated done:{" "}
                  <span className="font-semibold">{formatLocal(estimatedDone)}</span>
                </>
              ) : (
                <span>Pick a date & time to see the estimate.</span>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-sm font-extrabold text-slate-900">
            Payment options
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPaymentMethod('cash')}
              className={
                paymentMethod === 'cash'
                  ? 'rounded-2xl border border-brand-200 bg-brand-50 p-4 text-left ring-2 ring-brand-300'
                  : 'rounded-2xl border border-slate-200 bg-white p-4 text-left hover:bg-slate-50'
              }
            >
              <div className="text-sm font-extrabold text-slate-900">Cash</div>
              <div className="mt-1 text-sm text-slate-600">
                Pay at the spa counter.
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod('upi')}
              className={
                paymentMethod === 'upi'
                  ? 'rounded-2xl border border-brand-200 bg-brand-50 p-4 text-left ring-2 ring-brand-300'
                  : 'rounded-2xl border border-slate-200 bg-white p-4 text-left hover:bg-slate-50'
              }
            >
              <div className="text-sm font-extrabold text-slate-900">UPI</div>
              <div className="mt-1 text-sm text-slate-600">
                Pay using UPI ID.
              </div>
            </button>
          </div>

          {paymentMethod === 'upi' ? (
            <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-700">
                UPI ID
              </label>
              <input
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="name@bank"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
              />
              {!upiOk ? (
                <p className="mt-1 text-sm text-rose-600">
                  Enter a valid UPI ID (example: <span className="font-semibold">name@bank</span>).
                </p>
              ) : null}
            </div>
          ) : (
            <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
              You can pay cash when you arrive. Your booking ticket will be generated now.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="text-sm font-extrabold text-slate-900">
              Usual details
            </div>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-brand-50 px-3 py-2 ring-1 ring-brand-100">
              <input
                type="checkbox"
                checked={longTerm}
                onChange={(e) => setLongTerm(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-600"
              />
              <span className="text-sm font-bold text-brand-900">
                Long-term customer (10% off)
              </span>
            </label>
          </div>

          {pet ? (
            <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  Pet
                </div>
                <div className="mt-1 font-semibold text-slate-900">
                  {pet.petName} • {pet.breed} • {pet.age} yrs
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  Owner
                </div>
                <div className="mt-1 font-semibold text-slate-900">
                  {pet.ownerName}
                </div>
                <div className="text-slate-700">{pet.phone}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 sm:col-span-2">
                <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  Address
                </div>
                <div className="mt-1 font-semibold text-slate-900">
                  {pet.address}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-3 text-sm text-slate-700">
              Add pet details to see them here.
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-sm font-extrabold text-slate-900">
            Order summary
          </div>

          {items.length === 0 ? (
            <div className="mt-3 text-sm text-slate-700">
              Your cart is empty. Go back to Packages to add something.
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200">
                {items.map((x) => (
                  <div
                    key={x.packageId}
                    className="flex items-start justify-between gap-3 bg-white p-3"
                  >
                    <div className="text-left">
                      <div className="text-sm font-extrabold text-slate-900">
                        {x.info.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        Qty: {x.quantity}
                      </div>
                    </div>
                    <div className="text-right text-sm font-extrabold text-slate-900">
                      ₹{x.lineTotal}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-slate-50 p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Subtotal</span>
                  <span className="font-extrabold text-slate-900">₹{subtotal}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-slate-700">Discount</span>
                  <span className="font-extrabold text-emerald-700">
                    -₹{discount}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-base">
                  <span className="font-extrabold text-slate-900">Total</span>
                  <span className="font-extrabold text-slate-900">₹{total}</span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                clearCart()
                navigate('/packages', { replace: true })
              }}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-900 shadow-sm hover:bg-slate-50"
            >
              Clear cart
            </button>

            <button
              type="button"
              disabled={!canPay}
              onClick={() => {
                const bookingId = `PSB-${Math.random().toString(16).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`
                const createdAt = new Date().toISOString()
                const startAt = start!.toISOString()
                const estimatedDoneAt = (estimatedDone ?? start!)!.toISOString()
                saveLastBooking({
                  bookingId,
                  createdAt,
                  startAt,
                  estimatedDoneAt,
                  paymentMethod,
                  upiId: paymentMethod === 'upi' ? upiId.trim() : undefined,
                  items: cart,
                  subtotal,
                  discount,
                  total,
                  longTermCustomer: longTerm,
                })
                clearCart()
                navigate('/success', { replace: true })
              }}
              className="inline-flex items-center justify-center rounded-xl bg-brand-700 px-4 py-3 text-sm font-extrabold text-white shadow-sm shadow-brand-900/20 hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
              Confirm & get ticket
            </button>
          </div>
        </div>
      </div>
    </AuthShell>
  )
}

