import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/AuthShell'
import { savePetDetails } from '../lib/checkout'
import { CornerNav } from '../components/CornerNav'
import { TopBar } from '../components/TopBar'

type PetDetails = {
  petName: string
  age: string
  breed: string
  ownerName: string
  phone: string
  address: string
}

export function PetDetailsPage() {
  const navigate = useNavigate()
  const [data, setData] = useState<PetDetails>({
    petName: '',
    age: '',
    breed: '',
    ownerName: '',
    phone: '',
    address: '',
  })
  const [touched, setTouched] = useState<Record<keyof PetDetails, boolean>>({
    petName: false,
    age: false,
    breed: false,
    ownerName: false,
    phone: false,
    address: false,
  })

  const errors = useMemo(() => {
    const e: Partial<Record<keyof PetDetails, string>> = {}

    const req = (k: keyof PetDetails, label: string) => {
      if (!touched[k]) return
      if (!data[k].trim()) e[k] = `${label} is required.`
    }

    req('petName', 'Pet name')
    req('breed', 'Breed')
    req('ownerName', 'Owner name')
    req('address', 'Address')

    if (touched.age) {
      if (!data.age.trim()) e.age = 'Age is required.'
      else if (!/^\d+$/.test(data.age)) e.age = 'Age must be a number.'
      else if (Number(data.age) <= 0) e.age = 'Age must be greater than 0.'
    }

    if (touched.phone) {
      const p = data.phone.replace(/\s/g, '')
      if (!p) e.phone = 'Phone number is required.'
      else if (!/^[+\d][\d]{7,14}$/.test(p))
        e.phone = 'Enter a valid phone number.'
    }

    return e
  }, [data, touched])

  const canSubmit =
    Object.keys(errors).length === 0 &&
    data.petName &&
    data.age &&
    data.breed &&
    data.ownerName &&
    data.phone &&
    data.address

  const setField = <K extends keyof PetDetails>(k: K, v: string) => {
    setData((d) => ({ ...d, [k]: v }))
  }

  const blur = (k: keyof PetDetails) => setTouched((t) => ({ ...t, [k]: true }))

  return (
    <AuthShell
      title="Pet details"
      subtitle="Tell us about your dog and how to reach you. This helps us prepare for a smooth spa visit."
    >
      <TopBar homeTo="/packages" />
      <CornerNav backTo="/login" backLabel="Back" nextTo="/packages" nextLabel="Next" />
      <div className="text-left">
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Pet details
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Use <span className="font-semibold">Sign out</span> (top-right) to switch
          accounts.
        </p>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          setTouched({
            petName: true,
            age: true,
            breed: true,
            ownerName: true,
            phone: true,
            address: true,
          })
          if (!canSubmit) return
          savePetDetails(data)
          navigate('/packages')
        }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold text-slate-700">
              Pet name
            </label>
            <input
              value={data.petName}
              onChange={(e) => setField('petName', e.target.value)}
              onBlur={() => blur('petName')}
              placeholder="Bruno"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
            />
            {errors.petName ? (
              <p className="mt-1 text-sm text-rose-600">{errors.petName}</p>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700">
              Age
            </label>
            <input
              value={data.age}
              onChange={(e) => setField('age', e.target.value)}
              onBlur={() => blur('age')}
              inputMode="numeric"
              placeholder="3"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
            />
            {errors.age ? (
              <p className="mt-1 text-sm text-rose-600">{errors.age}</p>
            ) : null}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700">
            Breed
          </label>
          <input
            value={data.breed}
            onChange={(e) => setField('breed', e.target.value)}
            onBlur={() => blur('breed')}
            placeholder="Golden Retriever"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
          />
          {errors.breed ? (
            <p className="mt-1 text-sm text-rose-600">{errors.breed}</p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 ring-1 ring-brand-100">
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
                Owner contact
              </div>
              <div className="text-xs text-slate-600">
                We’ll use this for confirmations and reminders.
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Owner name
              </label>
              <input
                value={data.ownerName}
                onChange={(e) => setField('ownerName', e.target.value)}
                onBlur={() => blur('ownerName')}
                placeholder="Rakshitha"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
              />
              {errors.ownerName ? (
                <p className="mt-1 text-sm text-rose-600">{errors.ownerName}</p>
              ) : null}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Phone number
              </label>
              <input
                value={data.phone}
                onChange={(e) => setField('phone', e.target.value)}
                onBlur={() => blur('phone')}
                placeholder="+91 9876543210"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
              />
              {errors.phone ? (
                <p className="mt-1 text-sm text-rose-600">{errors.phone}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-semibold text-slate-700">
              Address
            </label>
            <textarea
              value={data.address}
              onChange={(e) => setField('address', e.target.value)}
              onBlur={() => blur('address')}
              rows={3}
              placeholder="House no, street, city, pincode"
              className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none ring-brand-600/20 placeholder:text-slate-400 focus:border-brand-400 focus:ring-4"
            />
            {errors.address ? (
              <p className="mt-1 text-sm text-rose-600">{errors.address}</p>
            ) : null}
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand-700 px-4 py-3 text-sm font-extrabold text-white shadow-sm shadow-brand-900/20 transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
        >
          Continue to packages
        </button>
      </form>
    </AuthShell>
  )
}

