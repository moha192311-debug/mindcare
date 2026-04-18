/**
 * App.jsx — Root router
 *
 * Routes:
 *   /              → LandingPage        (public)
 *   /login         → LoginPage          (public, redirects if logged in)
 *   /register      → RegisterPage       (public, redirects if logged in)
 *   /patient/*     → PatientDashboard   (protected, role=patient)
 *   /doctor/*      → DoctorDashboard    (protected, role=doctor)
 *   *              → NotFound
 */

import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@context/AuthContext'
import { useApp } from '@context/AppContext'

import LandingPage      from '@pages/LandingPage'
import LoginPage        from '@pages/auth/LoginPage'
import RegisterPage     from '@pages/auth/RegisterPage'
import PatientDashboard from '@pages/patient/PatientDashboard'
import DoctorDashboard  from '@pages/doctor/DoctorDashboard'
import ProtectedRoute   from '@components/shared/ProtectedRoute'
import Toast            from '@components/shared/Toast'
import ErrorBoundary    from '@components/shared/ErrorBoundary'
import Modal            from '@components/shared/Modal'
import LoadingSpinner   from '@components/shared/LoadingSpinner'

// Public route — redirects logged-in users to their dashboard
function PublicRoute({ children }) {
  const { user, isLoading } = useAuth()
  if (isLoading) return <div className="auth-loading"><div className="auth-spinner" /></div>
  if (user) return <Navigate to={user.role === 'doctor' ? '/doctor' : '/patient'} replace />
  return children
}

function NotFound() {
  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', background:'var(--cream)' }}>
      <div style={{ fontSize:'4rem' }}>🧭</div>
      <h2 style={{ fontFamily:'Fraunces,serif', fontSize:'2rem', color:'var(--dark)' }}>Page not found</h2>
      <p style={{ color:'var(--muted)' }}>The page you're looking for doesn't exist.</p>
      <a href="/" className="btn btn-dark">← Back to home</a>
    </div>
  )
}

export default function App() {
  const { modal, closeModal } = useApp()

  return (
    <ErrorBoundary>
      <div className="app-root">
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />

          <Route path="/login" element={
            <PublicRoute><LoginPage /></PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute><RegisterPage /></PublicRoute>
          } />

          {/* Protected — Patient */}
          <Route path="/patient/*" element={
            <ProtectedRoute role="patient">
              <PatientDashboard />
            </ProtectedRoute>
          } />

          {/* Protected — Doctor */}
          <Route path="/doctor/*" element={
            <ProtectedRoute role="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Global modal */}
        {modal && <Modal type={modal} onClose={closeModal} />}

        {/* Global toast */}
        <Toast />
      </div>
    </ErrorBoundary>
  )
}
