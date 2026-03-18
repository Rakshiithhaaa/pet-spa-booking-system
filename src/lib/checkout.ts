export type PackageId = 'haircut' | 'haircut-bath' | 'coloring' | 'premium-spa'

export type PetDetails = {
  petName: string
  age: string
  breed: string
  ownerName: string
  phone: string
  address: string
}

export type CartItem = {
  packageId: PackageId
  quantity: number
}

export type BookingReceipt = {
  bookingId: string
  createdAt: string
  startAt: string
  estimatedDoneAt: string
  paymentMethod: 'cash' | 'upi'
  upiId?: string
  items: CartItem[]
  subtotal: number
  discount: number
  total: number
  longTermCustomer: boolean
}

const PET_DETAILS_KEY = 'pet-spa:pet-details'
const CART_KEY = 'pet-spa:cart'
const LAST_BOOKING_KEY = 'pet-spa:last-booking'
const FAVORITES_KEY = 'pet-spa:favorites:packages'

export function loadPetDetails(): PetDetails | null {
  try {
    const raw = localStorage.getItem(PET_DETAILS_KEY)
    if (!raw) return null
    return JSON.parse(raw) as PetDetails
  } catch {
    return null
  }
}

export function savePetDetails(details: PetDetails) {
  localStorage.setItem(PET_DETAILS_KEY, JSON.stringify(details))
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    if (!Array.isArray(parsed)) return []
    return parsed
  } catch {
    return []
  }
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export function clearCart() {
  localStorage.removeItem(CART_KEY)
}

export function clearSession() {
  localStorage.removeItem(PET_DETAILS_KEY)
  localStorage.removeItem(CART_KEY)
  localStorage.removeItem(LAST_BOOKING_KEY)
  localStorage.removeItem(FAVORITES_KEY)
}

export function saveLastBooking(receipt: BookingReceipt) {
  localStorage.setItem(LAST_BOOKING_KEY, JSON.stringify(receipt))
}

export function loadLastBooking(): BookingReceipt | null {
  try {
    const raw = localStorage.getItem(LAST_BOOKING_KEY)
    if (!raw) return null
    return JSON.parse(raw) as BookingReceipt
  } catch {
    return null
  }
}

