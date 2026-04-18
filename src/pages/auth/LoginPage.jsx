/**
 * Login Page — /login
 * Standalone page (not modal) with full form validation
 */

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@context/AuthContext'
import { authBridge } from '@utils/apiConfig'
import { loginSchema } from '@utils/validation'

function FieldError({ error }) {
  if (!error) return null
  return <span className="field-error">{error.message}</span>
}

export default function LoginPage() {
  const [tab, setTab]     = useState('patient')
  const { login }         = useAuth()
  const navigate          = useNavigate()
  const location          = useLocation()
  const from              = location.state?.from?.pathname || null

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (data) => {
    try {
      const res = await authBridge.login(data)
      login(res)
      const dest = from || (res.user?.role === 'doctor' ? '/doctor' : '/patient')
      navigate(dest, { replace: true })
    } catch (err) {
      setError('root', { message: err.message || 'Invalid email or password' })
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <Link to="/" className="auth-logo">
          <div className="land-mark">🧠</div>
          <div className="land-name">Mind<span>Care</span></div>
        </Link>

        <h2>Welcome back</h2>
        <p className="auth-sub">Sign in to continue your journey</p>

        {/* Role tabs */}
        <div className="tabs" style={{ marginBottom: '1.4rem' }}>
          <button className={`tab${tab === 'patient' ? ' on' : ''}`} onClick={() => setTab('patient')}>
            Patient
          </button>
          <button className={`tab${tab === 'doctor' ? ' on' : ''}`} onClick={() => setTab('doctor')}>
            Doctor
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="f-group">
            <div className="f-label">Email</div>
            <input
              className={`f-input${errors.email ? ' f-input-err' : ''}`}
              type="email"
              placeholder="you@email.com"
              autoComplete="email"
              {...register('email')}
            />
            <FieldError error={errors.email} />
          </div>

          <div className="f-group">
            <div className="f-label">Password</div>
            <input
              className={`f-input${errors.password ? ' f-input-err' : ''}`}
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              {...register('password')}
            />
            <FieldError error={errors.password} />
          </div>

          <div style={{ textAlign: 'right', marginBottom: '.85rem' }}>
            <Link to="/forgot-password" className="auth-link" style={{ fontSize: '.75rem' }}>
              Forgot password?
            </Link>
          </div>

          {errors.root && <div className="api-error">{errors.root.message}</div>}

          <button type="submit" className="sub-btn" disabled={isSubmitting}>
            {isSubmitting
              ? 'Signing in…'
              : `Sign in as ${tab === 'doctor' ? 'Doctor' : 'Patient'}`}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link">Create one free</Link>
        </p>
      </div>

      {/* Decorative side */}
      <div className="auth-hero">
        <div className="auth-hero-content">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧠</div>
          <h3>Your mind deserves real care</h3>
          <p>Connect with licensed therapists, track your wellness journey, and access AI-powered support — all in one compassionate space.</p>
          <div className="auth-stats">
            {[['12K+','Active Patients'], ['350+','Certified Doctors'], ['98%','Satisfaction']].map(([n, l]) => (
              <div key={l} className="auth-stat">
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
