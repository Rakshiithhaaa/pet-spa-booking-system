import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import type { CartItem, PackageId } from '../lib/checkout'
import { loadCart, saveCart } from '../lib/checkout'
import { CornerNav } from '../components/CornerNav'
import { TopBar } from '../components/TopBar'

type SpaPackage = {
  id: PackageId
  name: string
  short: string
  includes: string[]
  duration: string
  durationMins: number
  bestFor: string
  price: number
}

const PACKAGES: SpaPackage[] = [
  {
    id: 'haircut',
    name: 'Only Hair Cut',
    short: 'A clean, comfy cut tailored to your dog.',
    includes: ['Consultation', 'Hair cut & shaping', 'Finishing brush'],
    duration: '30–45 min',
    durationMins: 45,
    bestFor: 'Quick grooming refresh',
    price: 399,
  },
  {
    id: 'haircut-bath',
    name: 'Haircut + Bath (incl. nail trimming)',
    short: 'Full fresh-up with bath and nail trimming.',
    includes: [
      'Bath & blow dry',
      'Hair cut & shaping',
      'Nail trimming',
      'Ear wipe',
    ],
    duration: '60–90 min',
    durationMins: 90,
    bestFor: 'Regular grooming day',
    price: 799,
  },
  {
    id: 'coloring',
    name: 'Colouring (temporary)',
    short: 'Fun, pet-safe temporary colour for special days.',
    includes: [
      'Temporary pet-safe colour',
      'Light styling',
      'After-care tips',
    ],
    duration: '45–70 min',
    durationMins: 70,
    bestFor: 'Events, photos, celebrations',
    price: 999,
  },
  {
    id: 'premium-spa',
    name: 'Premium Spa',
    short: 'Our most relaxing package — clean, calm, and premium.',
    includes: [
      'Aromatherapy bath',
      'Deep coat conditioning',
      'Hair cut & shaping',
      'Nail trimming',
      'Paw & nose balm',
    ],
    duration: '90–120 min',
    durationMins: 120,
    bestFor: 'Luxury spa treatment',
    price: 1499,
  },
]

function favoritesKey() {
  return 'pet-spa:favorites:packages'
}

export function PackagesPage() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<SpaPackage | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [favorites, setFavorites] = useState<Record<PackageId, boolean>>({
    haircut: false,
    'haircut-bath': false,
    coloring: false,
    'premium-spa': false,
  })

  useEffect(() => {
    setCart(loadCart())
  }, [])

  useEffect(() => {
    saveCart(cart)
  }, [cart])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(favoritesKey())
      if (!raw) return
      const parsed = JSON.parse(raw) as Record<string, boolean>
      setFavorites((prev) => ({
        ...prev,
        ...Object.fromEntries(
          Object.entries(parsed).filter(([k]) =>
            ['haircut', 'haircut-bath', 'coloring', 'premium-spa'].includes(k),
          ),
        ),
      }))
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(favoritesKey(), JSON.stringify(favorites))
  }, [favorites])

  const favoriteCount = useMemo(
    () => Object.values(favorites).filter(Boolean).length,
    [favorites],
  )

  const cartCount = useMemo(
    () => cart.reduce((sum, x) => sum + x.quantity, 0),
    [cart],
  )

  const addToCart = (packageId: PackageId) => {
    setCart((items) => {
      const found = items.find((x) => x.packageId === packageId)
      if (found) {
        return items.map((x) =>
          x.packageId === packageId ? { ...x, quantity: x.quantity + 1 } : x,
        )
      }
      return [...items, { packageId, quantity: 1 }]
    })
  }

  return (
    <AuthShell
      title="Packages"
      subtitle="Pick a package, view details, and mark your favourites."
    >
      <TopBar homeTo="/packages" />
      <CornerNav
        backTo="/pet-details"
        backLabel="Back"
        nextTo="/billing"
        nextLabel="Next"
        nextDisabled={cartCount === 0}
      />
      <div className="flex items-start justify-between gap-4">
        <div className="text-left">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Packages
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            <Link
              to="/pet-details"
              className="font-semibold text-brand-700 hover:text-brand-800"
            >
              Back to Pet Details
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <div className="rounded-2xl bg-brand-50 px-4 py-2 text-sm font-bold text-brand-800 ring-1 ring-brand-100">
            Favourites: {favoriteCount}
          </div>
          <button
            type="button"
            onClick={() => navigate('/billing')}
            className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            disabled={cartCount === 0}
          >
            Proceed to billing ({cartCount})
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-12 gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-extrabold uppercase tracking-wide text-slate-600">
          <div className="col-span-6">Package</div>
          <div className="col-span-2 hidden sm:block">Duration</div>
          <div className="col-span-2 hidden sm:block">Price</div>
          <div className="col-span-2 text-right">Fav / Cart</div>
        </div>

        <ul className="divide-y divide-slate-200">
          {PACKAGES.map((p) => (
            <li key={p.id} className="px-4 py-4">
              <div className="grid grid-cols-12 items-start gap-2">
                <button
                  type="button"
                  className="col-span-12 text-left sm:col-span-6"
                  onClick={() => setSelected(p)}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 ring-1 ring-brand-100">
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="h-5 w-5 fill-brand-700"
                      >
                        <path d="M7.25 10.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm9.5 0a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM9 6.5a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm14 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM12 20.75c-3.2 0-6.75-1.9-6.75-5.1 0-2.1 1.35-3.2 3-3.2.9 0 1.7.25 2.35.7.45.3 1.05.3 1.5 0 .65-.45 1.45-.7 2.35-.7 1.65 0 3 1.1 3 3.2 0 3.2-3.55 5.1-6.75 5.1Z" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {p.name}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">
                        {p.short}{' '}
                        <span className="font-semibold text-brand-700">
                          Click to see details
                        </span>
                      </div>
                    </div>
                  </div>
                </button>

                <div className="col-span-2 hidden pt-1 text-sm font-semibold text-slate-700 sm:block">
                  {p.duration}
                </div>

                <div className="col-span-2 hidden pt-1 text-sm font-extrabold text-slate-900 sm:block">
                  ₹{p.price}
                </div>

                <div className="col-span-12 flex flex-wrap justify-end gap-2 sm:col-span-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFavorites((f) => ({ ...f, [p.id]: !f[p.id] }))
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-50"
                    aria-pressed={favorites[p.id]}
                    aria-label={
                      favorites[p.id]
                        ? `Remove ${p.name} from favourites`
                        : `Add ${p.name} to favourites`
                    }
                  >
                    <span
                      className={
                        favorites[p.id] ? 'text-amber-500' : 'text-slate-400'
                      }
                    >
                      ★
                    </span>
                    <span className="hidden sm:inline">
                      {favorites[p.id] ? 'Saved' : 'Save'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => addToCart(p.id)}
                    className="inline-flex items-center justify-center rounded-xl bg-brand-700 px-3 py-2 text-sm font-extrabold text-white shadow-sm shadow-brand-900/20 hover:bg-brand-800"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-black/5">
            <div className="bg-gradient-to-br from-brand-700 via-brand-600 to-sky-400 p-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-white/90">
                    Package details
                  </div>
                  <div className="mt-1 text-xl font-extrabold">
                    {selected.name}
                  </div>
                  <div className="mt-1 text-sm text-white/90">
                    {selected.short}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-xl bg-white/15 px-3 py-2 text-sm font-bold ring-1 ring-white/20 hover:bg-white/20"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="p-6 text-left">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                    Duration
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">
                    {selected.duration}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                    Price
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">
                    ₹{selected.price}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                    Best for
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">
                    {selected.bestFor}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="text-sm font-extrabold text-slate-900">
                  What’s included
                </div>
                <ul className="mt-2 space-y-2 text-sm text-slate-700">
                  {selected.includes.map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-brand-600" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFavorites((f) => ({ ...f, [selected.id]: !f[selected.id] }))
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-extrabold text-slate-900 shadow-sm hover:bg-slate-50"
                >
                  <span
                    className={
                      favorites[selected.id] ? 'text-amber-500' : 'text-slate-400'
                    }
                  >
                    ★
                  </span>
                  {favorites[selected.id] ? 'Saved to favourites' : 'Add to favourites'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(selected.id)
                    setSelected(null)
                  }}
                  className="inline-flex items-center justify-center rounded-xl bg-brand-700 px-4 py-3 text-sm font-extrabold text-white shadow-sm shadow-brand-900/20 hover:bg-brand-800"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </AuthShell>
  )
}

