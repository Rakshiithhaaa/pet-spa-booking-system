import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from './pages/LoginPage'
import { BillingPage } from './pages/BillingPage'
import { PetDetailsPage } from './pages/PetDetailsPage'
import { PackagesPage } from './pages/PackagesPage'
import { SignUpPage } from './pages/SignUpPage'
import { SuccessPage } from './pages/SuccessPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/pet-details" element={<PetDetailsPage />} />
      <Route path="/packages" element={<PackagesPage />} />
      <Route path="/billing" element={<BillingPage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
