/**
 * Patient Dashboard — /patient
 * All data from patientBridge (mock now → real API later via apiConfig.js)
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '@context/AuthContext'
import { useApp } from '@context/AppContext'
import { useApi } from '@hooks/useApi'
import { patientBridge } from '@utils/apiConfig'
import { MOCK } from '@utils/mockData'
import PatientMessages from '@components/patient/PatientMessages'
import Modal from '@components/shared/Modal'
import LoadingSpinner from '@components/shared/LoadingSpinner'

const NAV = [
  { id:'dashboard',    icon:'⊞',  label:'Dashboard' },
  { id:'appointments', icon:'📅', label:'Appointments' },
  { id:'mood',         icon:'🌤', label:'Mood Tracker' },
  { id:'messages',     icon:'💬', label:'Messages', badge:2 },
  { id:'treatment',    icon:'📋', label:'Treatment Plan' },
  { id:'qa',           icon:'❓', label:'Q&A Board' },
  { id:'profile',      icon:'👤', label:'My Profile' },
]

// ── Dashboard ──────────────────────────────────────────────
function PageDashboard({ openModal }) {
  const { data, loading, execute } = useApi(patientBridge.getDashboard)
  useEffect(() => { execute().catch(() => {}) }, [])

  const d = data || MOCK.patient.dashboard

  return (
    <div className="page">
      <div className="banner" style={{ background:'linear-gradient(135deg,var(--sage),var(--sage-l))' }}>
        <div className="bn-txt">
          <h2>Good morning 🌿</h2>
          <p>You have upcoming sessions this week. Keep going!</p>
        </div>
        <button className="btn" style={{ background:'rgba(255,255,255,.2)', color:'#fff' }} onClick={() => openModal('book')}>
          + Book Session
        </button>
      </div>

      {loading ? <LoadingSpinner text="Loading…" /> : (
        <>
          <div className="stats-row">
            {[
              ['📅','Sessions',      d.sessionCount,          'This month',      'var(--sage-p)'],
              ['😊','Mood Score',    d.moodScore,             d.moodTrend || '+0.8 this week', 'rgba(74,143,181,.1)'],
              ['📋','Plan Progress', `${d.planProgress}%`,    '3 tasks left',    'rgba(201,151,58,.1)'],
              ['💬','AI Chats',      d.aiChats,               'This month',      'rgba(196,99,74,.08)'],
            ].map(([icon, lbl, val, sub, bg]) => (
              <div key={lbl} className="stat-card">
                <div className="s-icon" style={{ background:bg }}>{icon}</div>
                <div><div className="s-lbl">{lbl}</div><div className="s-val">{val}</div><div className="s-sub">{sub}</div></div>
              </div>
            ))}
          </div>

          <div className="g2">
            <div className="card">
              <div className="card-hd"><span className="card-title">Upcoming Sessions</span><button className="card-link">View all</button></div>
              <div className="card-body">
                {d.upcomingSessions.map((s, i) => (
                  <div key={i} className={`appt${s.hi?' hi':''}`}>
                    <div className="appt-date"><div className="d">{s.day}</div><div className="m">{s.month}</div></div>
                    <div className="appt-info"><strong>{s.doctor}</strong><span>{s.spec}</span></div>
                    <div className="appt-time">{s.time}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-hd"><span className="card-title">This Week's Mood</span></div>
              <div className="card-body">
                <div className="mood-week">
                  {d.weekMood.map(({ day, emoji, cls }, i) => (
                    <div key={i} className="md"><span className="dl">{day}</span><div className={`mc ${cls}`}>{emoji}</div></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ── Appointments ───────────────────────────────────────────
function PageAppointments({ openModal }) {
  const { data, loading, execute } = useApi(patientBridge.getAppointments)
  useEffect(() => { execute().catch(() => {}) }, [])
  const appointments = data?.appointments || MOCK.patient.appointments

  return (
    <div className="page">
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:'1.2rem' }}>
        <button className="btn btn-sage" onClick={() => openModal('book')}>+ Book New Session</button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <div className="card">
          <div className="card-hd"><span className="card-title">Upcoming Appointments</span></div>
          <div className="card-body">
            {appointments.map((s, i) => (
              <div key={s.id || i} className={`appt${s.hi?' hi':''}`}>
                <div className="appt-date"><div className="d">{s.day}</div><div className="m">{s.month}</div></div>
                <div className="appt-info"><strong>{s.doctor}</strong><span>{s.spec}</span></div>
                <div className="appt-time">{s.time}</div>
                <button className="sm-btn">Reschedule</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Mood Tracker ───────────────────────────────────────────
function PageMood() {
  const [selected, setSelected] = useState(null)
  const [note, setNote]         = useState('')
  const [saving, setSaving]     = useState(false)
  const [saved, setSaved]       = useState(false)
  const { showToast }           = useApp()

  const moods = [['😄','Great',5],['😊','Good',4],['😐','Neutral',3],['😟','Not great',2],['😔','Low',1]]

  const logMood = async () => {
    if (!selected) return
    setSaving(true)
    try {
      await patientBridge.logMood({ score:selected.score, label:selected.label, note })
      setSaved(true)
      showToast('Mood logged successfully!')
      setTimeout(() => { setSaved(false); setNote(''); setSelected(null) }, 2000)
    } catch { showToast('Failed to log mood', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div className="page">
      <div className="card" style={{ marginBottom:'1.1rem' }}>
        <div className="card-hd"><span className="card-title">How are you feeling right now?</span></div>
        <div className="card-body">
          <div style={{ display:'flex', justifyContent:'space-around', flexWrap:'wrap', gap:'1rem' }}>
            {moods.map(([emoji, label, score]) => (
              <div key={label} onClick={() => setSelected({ emoji, label, score })}
                style={{ textAlign:'center', cursor:'pointer', padding:'.75rem 1rem', borderRadius:'var(--r)',
                  border:`1.5px solid ${selected?.label===label?'var(--sage)':'var(--bd)'}`,
                  background:selected?.label===label?'var(--sage-p)':'' }}>
                <div style={{ fontSize:'1.6rem' }}>{emoji}</div>
                <div style={{ fontSize:'.72rem', fontWeight:700, color:selected?.label===label?'var(--sage)':'var(--muted)', marginTop:'.3rem' }}>{label}</div>
              </div>
            ))}
          </div>
          {selected && <textarea className="f-input" value={note} onChange={e=>setNote(e.target.value)} placeholder="What's on your mind? (optional)" style={{ minHeight:80, marginTop:'1rem' }} />}
          {selected && (
            <button className="sub-btn" onClick={logMood} disabled={saving} style={{ marginTop:'.5rem' }}>
              {saving ? 'Saving…' : saved ? '✅ Logged!' : 'Log Mood ✓'}
            </button>
          )}
        </div>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Mood This Month</span></div>
        <div className="card-body">
          <div style={{ display:'flex', gap:3, height:80, alignItems:'flex-end' }}>
            {MOCK.patient.moodHistory.map((v, i) => (
              <div key={i} style={{ flex:1, background:`rgba(74,124,89,${v/10})`, borderRadius:'3px 3px 0 0', height:`${v*10}%`, minWidth:4 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Treatment Plan ─────────────────────────────────────────
function PageTreatment() {
  const { data, loading, execute } = useApi(patientBridge.getTreatmentPlan)
  useEffect(() => { execute().catch(() => {}) }, [])

  const tasks = data?.tasks || MOCK.patient.treatmentTasks
  const [checked, setChecked] = useState(() => tasks.filter(t => t.done).map(t => t.id))

  const toggle = async (id) => {
    const next = checked.includes(id) ? checked.filter(x=>x!==id) : [...checked, id]
    setChecked(next)
    await patientBridge.updateTaskStatus(id, next.includes(id)).catch(() => {})
  }

  const progress = tasks.length ? Math.round((checked.length / tasks.length) * 100) : 0

  return (
    <div className="page">
      {loading ? <LoadingSpinner /> : (
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Current Treatment Plan</span>
            <span className="card-link">{progress}% complete</span>
          </div>
          <div className="card-body">
            <div style={{ height:6, background:'var(--bd)', borderRadius:99, marginBottom:'1.2rem' }}>
              <div style={{ height:'100%', width:`${progress}%`, background:'var(--sage)', borderRadius:99, transition:'width .4s' }} />
            </div>
            {tasks.map((task, i) => (
              <div key={task.id} style={{ display:'flex', alignItems:'center', gap:'.85rem', padding:'.7rem 0', borderBottom:i<tasks.length-1?'1px solid var(--bd)':'none' }}>
                <div onClick={() => toggle(task.id)}
                  style={{ width:21, height:21, borderRadius:'50%', flexShrink:0, cursor:'pointer', transition:'all .2s', display:'flex', alignItems:'center', justifyContent:'center',
                    border:`2px solid ${checked.includes(task.id)?'var(--sage)':'var(--bd)'}`,
                    background:checked.includes(task.id)?'var(--sage)':'', fontSize:'.65rem', color:'#fff' }}>
                  {checked.includes(task.id) && '✓'}
                </div>
                <div>
                  <strong style={{ display:'block', fontSize:'.81rem', fontWeight:700, color:'var(--dark)', textDecoration:checked.includes(task.id)?'line-through':'none', opacity:checked.includes(task.id)?.6:1 }}>{task.title}</strong>
                  <span style={{ fontSize:'.7rem', color:'var(--muted)' }}>{task.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Q&A ────────────────────────────────────────────────────
function PageQA() {
  const { data, loading, execute } = useApi(patientBridge.getQAQuestions)
  useEffect(() => { execute().catch(() => {}) }, [])

  const [question, setQuestion] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const { showToast } = useApp()

  const submit = async () => {
    if (!question.trim()) return
    setSubmitting(true)
    try {
      await patientBridge.submitQuestion({ question })
      showToast('Question submitted!')
      setQuestion('')
    } catch { showToast('Failed to submit question', 'error') }
    finally { setSubmitting(false) }
  }

  const questions = data?.questions || MOCK.patient.qaQuestions

  return (
    <div className="page">
      <div className="card" style={{ marginBottom:'1.1rem' }}>
        <div className="card-hd"><span className="card-title">Ask a Question</span></div>
        <div className="card-body">
          <textarea className="f-input" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Ask our specialists anything about mental health…" style={{ minHeight:80 }} />
          <button className="sub-btn" disabled={!question.trim() || submitting} onClick={submit} style={{ marginTop:'.5rem' }}>
            {submitting ? 'Submitting…' : 'Submit Question'}
          </button>
        </div>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Recent Questions</span></div>
        <div className="card-body">
          {loading ? <LoadingSpinner size="sm" /> : questions.map((item, i) => (
            <div key={item.id} style={{ padding:'.85rem 0', borderBottom:i<questions.length-1?'1px solid var(--bd)':'none' }}>
              <p style={{ fontSize:'.83rem', fontWeight:700, color:'var(--dark)', marginBottom:'.4rem' }}>{item.q}</p>
              <p style={{ fontSize:'.78rem', color:'var(--muted)', lineHeight:1.55, marginBottom:'.5rem' }}>{item.a}</p>
              <span style={{ fontSize:'.68rem', color:'var(--muted)' }}>👍 {item.votes} helpful</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Profile ────────────────────────────────────────────────
function PageProfile() {
  const { user, updateUser } = useAuth()
  const { showToast }        = useApp()
  const [saving, setSaving]  = useState(false)

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name:        user?.name        || MOCK.patient.profile.name,
      email:       user?.email       || MOCK.patient.profile.email,
      phone:       user?.phone       || MOCK.patient.profile.phone,
      dateOfBirth: user?.dateOfBirth || MOCK.patient.profile.dateOfBirth,
    }
  })

  const onSave = async (formData) => {
    setSaving(true)
    try {
      await patientBridge.updateProfile(formData)
      updateUser(formData)
      showToast('Profile updated successfully!')
    } catch { showToast('Failed to save changes', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd"><span className="card-title">My Profile</span></div>
        <div className="card-body">
          <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem' }}>
            <div style={{ width:64, height:64, borderRadius:'50%', background:'linear-gradient(135deg,var(--sage),var(--sky))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem' }}>😊</div>
            <div>
              <strong style={{ display:'block', fontSize:'1rem', fontWeight:700, color:'var(--dark)' }}>{user?.name || MOCK.patient.profile.name}</strong>
              <span style={{ fontSize:'.8rem', color:'var(--muted)' }}>Patient · Joined {MOCK.patient.profile.joinedDate}</span>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSave)}>
            <div className="g2">
              <div className="f-group"><div className="f-label">Full Name</div><input className="f-input" {...register('name')} /></div>
              <div className="f-group"><div className="f-label">Email</div><input className="f-input" type="email" {...register('email')} /></div>
              <div className="f-group"><div className="f-label">Phone</div><input className="f-input" {...register('phone')} /></div>
              <div className="f-group"><div className="f-label">Date of Birth</div><input className="f-input" type="date" {...register('dateOfBirth')} /></div>
            </div>
            <button type="submit" className="sub-btn" disabled={saving} style={{ marginTop:'.5rem' }}>
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

// ── Main Layout ────────────────────────────────────────────
export default function PatientDashboard() {
  const [page, setPage]   = useState('dashboard')
  const [modal, setModal] = useState(null)
  const { user, logout }  = useAuth()
  const navigate          = useNavigate()

  const handleLogout = async () => { await logout(); navigate('/', { replace:true }) }

  const titles = { dashboard:'Dashboard', appointments:'Appointments', mood:'Mood Tracker', messages:'Messages', treatment:'Treatment Plan', qa:'Q&A Board', profile:'My Profile' }

  return (
    <div style={{ display:'flex' }}>
      <aside className="sidebar" style={{ background:'var(--dark)' }}>
        <div className="sb-logo">
          <div className="sb-mark" style={{ background:'rgba(74,124,89,.2)' }}>🧠</div>
          <div className="sb-name">Mind<span>Care</span></div>
        </div>
        <div className="sb-user">
          <div className="sb-ava" style={{ background:'linear-gradient(135deg,var(--sage),var(--sky))' }}>😊</div>
          <div className="sb-info"><strong>{user?.name || 'Patient'}</strong><span>Patient</span></div>
          <div className="sb-dot" />
        </div>
        <nav className="nav-sec">
          <div className="nav-lbl">Navigation</div>
          {NAV.map((item) => (
            <button key={item.id} className={`nav-a${page===item.id?' on':''}`} onClick={() => setPage(item.id)}
              style={page===item.id ? { background:'rgba(74,124,89,.15)' } : {}}>
              <span className="nav-ic">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge" style={{ background:'var(--sage)' }}>{item.badge}</span>}
              {page===item.id && <span style={{ position:'absolute', left:0, top:'50%', transform:'translateY(-50%)', width:3, height:'60%', borderRadius:'0 3px 3px 0', background:'var(--sage)' }} />}
            </button>
          ))}
        </nav>
        <div className="sb-foot">
          <button className="nav-a" onClick={handleLogout}>← Sign Out</button>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div><h1>{titles[page]}</h1><span>MindCare · Patient Portal</span></div>
          <div className="tb-r">
            <button className="ic-btn"><div className="notif-dot" />🔔</button>
            <button className="ic-btn">⚙️</button>
          </div>
        </div>
        <div className="content">
          {page==='dashboard'    && <PageDashboard    openModal={setModal} />}
          {page==='appointments' && <PageAppointments openModal={setModal} />}
          {page==='mood'         && <PageMood />}
          {page==='messages'     && <PatientMessages />}
          {page==='treatment'    && <PageTreatment />}
          {page==='qa'           && <PageQA />}
          {page==='profile'      && <PageProfile />}
        </div>
      </main>

      {modal && <Modal type={modal} onClose={() => setModal(null)} />}
    </div>
  )
}
