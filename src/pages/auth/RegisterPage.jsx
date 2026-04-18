/**
 * Register Page — /register
 */

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@context/AuthContext'
import { authBridge } from '@utils/apiConfig'
import { registerPatientSchema, registerDoctorSchema } from '@utils/validation'

function FieldError({ error }) {
  if (!error) return null
  return <span className="field-error">{error.message}</span>
}

function PatientForm({ onSuccess }) {
  const { login } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm({
    resolver: zodResolver(registerPatientSchema),
  })

  const onSubmit = async (data) => {
    try {
      const res = await authBridge.register({ ...data, role: 'patient' })
      login(res)
      onSuccess()
    } catch (err) {
      setError('root', { message: err.message || 'Registration failed. Please try again.' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="f-group">
        <div className="f-label">Full Name</div>
        <input className={`f-input${errors.name ? ' f-input-err' : ''}`} placeholder="Your full name" autoComplete="name" {...register('name')} />
        <FieldError error={errors.name} />
      </div>
      <div className="f-group">
        <div className="f-label">Email</div>
        <input className={`f-input${errors.email ? ' f-input-err' : ''}`} type="email" placeholder="you@email.com" autoComplete="email" {...register('email')} />
        <FieldError error={errors.email} />
      </div>
      <div className="f-group">
        <div className="f-label">Password</div>
        <input className={`f-input${errors.password ? ' f-input-err' : ''}`} type="password" placeholder="Min 8 chars, 1 uppercase, 1 number" autoComplete="new-password" {...register('password')} />
        <FieldError error={errors.password} />
      </div>
      <div className="f-group">
        <div className="f-label">Confirm Password</div>
        <input className={`f-input${errors.confirmPassword ? ' f-input-err' : ''}`} type="password" placeholder="Repeat password" {...register('confirmPassword')} />
        <FieldError error={errors.confirmPassword} />
      </div>
      {errors.root && <div className="api-error">{errors.root.message}</div>}
      <button type="submit" className="sub-btn" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create Patient Account →'}
      </button>
    </form>
  )
}

function DoctorForm({ onSuccess }) {
  const { login } = useAuth()
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm({
    resolver: zodResolver(registerDoctorSchema),
  })

  const onSubmit = async (data) => {
    try {
      const res = await authBridge.register({ ...data, role: 'doctor' })
      login(res)
      onSuccess()
    } catch (err) {
      setError('root', { message: err.message || 'Registration failed. Please try again.' })
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="f-group">
        <div className="f-label">Full Name</div>
        <input className={`f-input${errors.name ? ' f-input-err' : ''}`} placeholder="Dr. Full Name" {...register('name')} />
        <FieldError error={errors.name} />
      </div>
      <div className="f-group">
        <div className="f-label">Email</div>
        <input className={`f-input${errors.email ? ' f-input-err' : ''}`} type="email" placeholder="doctor@clinic.com" {...register('email')} />
        <FieldError error={errors.email} />
      </div>
      <div className="f-group">
        <div className="f-label">Specialization</div>
        <select className={`f-input${errors.specialization ? ' f-input-err' : ''}`} {...register('specialization')}>
          <option value="">Select specialization</option>
          <option>Clinical Psychology</option>
          <option>Psychiatry</option>
          <option>CBT Therapy</option>
          <option>Counseling</option>
          <option>Trauma Therapy</option>
        </select>
        <FieldError error={errors.specialization} />
      </div>
      <div className="f-group">
        <div className="f-label">License Number</div>
        <input className={`f-input${errors.licenseNumber ? ' f-input-err' : ''}`} placeholder="Medical license #" {...register('licenseNumber')} />
        <FieldError error={errors.licenseNumber} />
      </div>
      <div className="f-group">
        <div className="f-label">Password</div>
        <input className={`f-input${errors.password ? ' f-input-err' : ''}`} type="password" placeholder="Min 8 characters" autoComplete="new-password" {...register('password')} />
        <FieldError error={errors.password} />
      </div>
      <div className="f-group">
        <div className="f-label">Confirm Password</div>
        <input className={`f-input${errors.confirmPassword ? ' f-input-err' : ''}`} type="password" placeholder="Repeat password" {...register('confirmPassword')} />
        <FieldError error={errors.confirmPassword} />
      </div>
      {errors.root && <div className="api-error">{errors.root.message}</div>}
      <button type="submit" className="sub-btn" disabled={isSubmitting}>
        {isSubmitting ? 'Registering…' : 'Register as Doctor →'}
      </button>
    </form>
  )
}

export default function RegisterPage() {
  const [tab, setTab] = useState('patient')
  const navigate      = useNavigate()

  const onSuccess = () => {
    navigate(tab === 'doctor' ? '/doctor' : '/patient', { replace: true })
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          <div className="land-mark">🧠</div>
          <div className="land-name">Mind<span>Care</span></div>
        </Link>

        <h2>Create your account</h2>
        <p className="auth-sub">Free forever. No credit card required.</p>

        <div className="tabs" style={{ marginBottom: '1.4rem' }}>
          <button className={`tab${tab === 'patient' ? ' on' : ''}`} onClick={() => setTab('patient')}>Patient</button>
          <button className={`tab${tab === 'doctor'  ? ' on' : ''}`} onClick={() => setTab('doctor')}>Doctor</button>
        </div>

        {tab === 'patient' ? <PatientForm onSuccess={onSuccess} /> : <DoctorForm onSuccess={onSuccess} />}

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>

      <div className="auth-hero">
        <div className="auth-hero-content">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💙</div>
          <h3>Join 12,000+ people on their healing journey</h3>
          <p>Licensed therapists, AI support, mood tracking — everything you need in one compassionate space.</p>
          <div className="auth-stats">
            {[['Free','To get started'], ['24/7','AI Support'], ['100%','Confidential']].map(([n, l]) => (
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
