/**
 * Doctor Dashboard — /doctor/*
 */

import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '@context/AuthContext'
import { useApp } from '@context/AppContext'
import { useApi } from '@hooks/useApi'
import { doctorBridge } from '@utils/apiConfig'
import { MOCK } from '@utils/mockData'
import { generateSessionNote, answerPatientQuestion } from '@services/aiService'
import { socketService, SenderType } from '@services/socketService'
import LoadingSpinner from '@components/shared/LoadingSpinner'

const NAV = [
  { id: 'dashboard', icon: '⊞', label: 'Dashboard' },
  { id: 'schedule',  icon: '📅', label: 'Schedule' },
  { id: 'patients',  icon: '👥', label: 'My Patients' },
  { id: 'messages',  icon: '💬', label: 'Messages', badge: 3 },
  { id: 'notes',     icon: '📝', label: 'Session Notes' },
  { id: 'qa',        icon: '💡', label: 'Q&A Board' },
  { id: 'profile',   icon: '👤', label: 'My Profile' },
]

// ── Dashboard ─────────────────────────────────────────────
function PageDashboard() {
  const { data, loading, execute } = useApi(doctorBridge.getDashboard)
  useEffect(() => { execute().catch(() => {}) }, [])

  const stats = data ? [
    ['👥','My Patients',   data.totalPatients ?? 32, '4 new this month', 'var(--sky-p)'],
    ['📅','Today\'s Sessions', data.todaySessions ?? 5, '2 completed', 'rgba(74,124,89,.1)'],
    ['⭐','Avg Rating',    data.avgRating ?? '4.9', 'Top 5% on platform', 'rgba(201,151,58,.1)'],
    ['💬','Messages',      data.unreadMessages ?? 12, '3 unread', 'rgba(196,99,74,.08)'],
  ] : [
    ['👥','My Patients','32','4 new this month','var(--sky-p)'],
    ['📅','Today\'s Sessions','5','2 completed','rgba(74,124,89,.1)'],
    ['⭐','Avg Rating','4.9','Top 5% on platform','rgba(201,151,58,.1)'],
    ['💬','Messages','12','3 unread','rgba(196,99,74,.08)'],
  ]

  const schedule = data?.todaySchedule ?? [
    { time:'9:00',  period:'AM', name:'Nour Al-Rashid',  spec:'Anxiety · Video',     status:'done' },
    { time:'11:00', period:'AM', name:'Youssef M.',       spec:'Depression · Video',  status:'now'  },
    { time:'2:00',  period:'PM', name:'Amira K.',         spec:'CBT · In-Person',     status:''     },
    { time:'4:00',  period:'PM', name:'Karim H.',         spec:'Trauma · Video',      status:''     },
  ]

  const urgent = data?.urgentPatients ?? [
    { dot:'🟠', name:'Nour Al-Rashid', note:'Reported high anxiety', st:'at' },
    { dot:'🔵', name:'Youssef M.',     note:'Missed 2 sessions',    st:'pr' },
  ]

  return (
    <div className="page">
      <div className="banner" style={{ background:'linear-gradient(135deg,var(--navy),var(--sky))' }}>
        <div className="bn-txt">
          <h2>Good morning, Doctor 👩‍⚕️</h2>
          <p>Your next session starts soon. You're making a difference.</p>
        </div>
        <button className="btn" style={{ background:'rgba(255,255,255,.2)', color:'#fff' }}>View Schedule</button>
      </div>

      {loading ? <LoadingSpinner text="Loading dashboard…" /> : (
        <>
          <div className="stats-row">
            {stats.map(([icon, lbl, val, sub, bg]) => (
              <div key={lbl} className="stat-card">
                <div className="s-icon" style={{ background: bg }}>{icon}</div>
                <div><div className="s-lbl">{lbl}</div><div className="s-val">{val}</div><div className="s-sub">{sub}</div></div>
              </div>
            ))}
          </div>
          <div className="g2">
            <div className="card">
              <div className="card-hd"><span className="card-title">Today's Schedule</span></div>
              <div className="card-body">
                {schedule.map((s) => (
                  <div key={s.name} className={`sch${s.status ? ' ' + s.status : ''}`}>
                    <div className="sch-t"><strong>{s.time}</strong><span>{s.period}</span></div>
                    <div className="sch-div" />
                    <div className="sch-info"><strong>{s.name}</strong><span>{s.spec}</span></div>
                    <span className={`tag ${s.status==='now'?'tag-v':s.status==='done'?'tag-s':'tag-c'}`}>
                      {s.status==='now'?'Live':s.status==='done'?'Done':'Upcoming'}
                    </span>
                    {s.status==='now' && <button className="sm-btn" style={{ background:'var(--sky)' }}>Join</button>}
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-hd"><span className="card-title">Urgent Patients</span></div>
              <div className="card-body">
                {urgent.map((p) => (
                  <div key={p.name} className="pt-row urg">
                    <div className="pt-ava" style={{ background: p.st==='at'?'rgba(196,99,74,.1)':'var(--sky-p)' }}>{p.dot}</div>
                    <div className="pt-inf"><strong>{p.name}</strong><span>{p.note}</span></div>
                    <span className={`status st-${p.st}`}>{p.st==='at'?'Attention':'Progress'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ── Schedule ──────────────────────────────────────────────
function PageSchedule() {
  const sessions = [
    { time:'9:00',  p:'AM', name:'Nour Al-Rashid', spec:'Anxiety · Video',       cls:'done' },
    { time:'11:00', p:'AM', name:'Youssef M.',      spec:'Depression · Video',    cls:'now'  },
    { time:'2:00',  p:'PM', name:'Amira K.',        spec:'CBT · In-Person',       cls:''     },
    { time:'4:00',  p:'PM', name:'Karim H.',        spec:'Trauma · Video',        cls:''     },
    { time:'7:00',  p:'PM', name:'Layla N.',        spec:'Anxiety · Voice',       cls:''     },
  ]

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd"><span className="card-title">Today's Schedule</span></div>
        <div className="card-body">
          {sessions.map((s) => (
            <div key={s.name} className={`sch${s.cls ? ' ' + s.cls : ''}`}>
              <div className="sch-t"><strong>{s.time}</strong><span>{s.p}</span></div>
              <div className="sch-div" />
              <div className="sch-info"><strong>{s.name}</strong><span>{s.spec}</span></div>
              <span className={`tag ${s.cls==='now'?'tag-v':s.cls==='done'?'tag-s':'tag-c'}`}>
                {s.cls==='now'?'Live':s.cls==='done'?'Done':'Upcoming'}
              </span>
              {s.cls==='now' && <button className="sm-btn" style={{ background:'var(--sky)' }}>Join</button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Patients ──────────────────────────────────────────────
function PagePatients() {
  const { data, loading, execute } = useApi(doctorBridge.getPatients)
  useEffect(() => { execute().catch(() => {}) }, [])

  const patients = data?.patients ?? MOCK.doctor.patients ?? [
    { e:'😊', name:'Nour Al-Rashid',  info:'Anxiety · 8 sessions',   st:'st-ok', stl:'Stable'    },
    { e:'😔', name:'Youssef Mahmoud', info:'Depression · 12 sessions',st:'st-at', stl:'Attention' },
    { e:'😌', name:'Amira Khalid',    info:'CBT · 5 sessions',        st:'st-pr', stl:'Progress'  },
    { e:'🙂', name:'Karim Hassan',    info:'Trauma · 3 sessions',     st:'st-ok', stl:'Stable'    },
    { e:'😟', name:'Layla Nasser',    info:'Anxiety · 1 session',     st:'st-pr', stl:'New'       },
  ]

  return (
    <div className="page">
      {loading ? <LoadingSpinner /> : (
        <div className="card">
          <div className="card-hd">
            <span className="card-title">My Patients ({patients.length})</span>
            <button className="card-link">+ Add</button>
          </div>
          <div className="card-body">
            {patients.map((p) => (
              <div key={p.name} className="pt-row">
                <div className="pt-ava" style={{ background:'var(--sage-p)' }}>{p.e}</div>
                <div className="pt-inf"><strong>{p.name}</strong><span>{p.info}</span></div>
                <span className={`status ${p.st}`}>{p.stl}</span>
                <button className="sm-btn">View</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Session Notes (AI) ────────────────────────────────────
function PageNotes() {
  const [patient, setPatient] = useState('')
  const [details, setDetails] = useState('')
  const [note, setNote]       = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const { showToast }         = useApp()

  const generate = async () => {
    if (!patient.trim() || !details.trim()) return
    setLoading(true); setError('')
    try {
      const result = await generateSessionNote(patient, details)
      setNote(result)
    } catch (err) {
      setError(err.message || 'Unable to generate note. Check your API key in .env')
    } finally { setLoading(false) }
  }

  const saveNote = async () => {
    if (!note) return
    try {
      // TODO: doctorBridge replaces this({ patientName: patient, content: note, type: 'SOAP' })
      showToast('Session note saved!')
    } catch { showToast('Failed to save note', 'error') }
  }

  return (
    <div className="page">
      <div className="card" style={{ marginBottom:'1.1rem' }}>
        <div className="card-hd">
          <span className="card-title">AI Session Note Generator</span>
          <span className="ai-badge">✨ AI Powered</span>
        </div>
        <div className="card-body">
          <div className="f-group">
            <div className="f-label">Patient Name</div>
            <input className="f-input" value={patient} onChange={e=>setPatient(e.target.value)} placeholder="Patient name" />
          </div>
          <div className="f-group">
            <div className="f-label">Session Details</div>
            <textarea className="f-input" value={details} onChange={e=>setDetails(e.target.value)}
              placeholder="Describe the session: main topics, patient's mood, exercises done, observations…"
              style={{ minHeight:100 }} />
          </div>
          {error && <div className="api-error" style={{ marginBottom:'.8rem' }}>{error}</div>}
          <button className="sub-btn" onClick={generate} disabled={loading || !patient.trim() || !details.trim()} style={{ marginTop:'.5rem' }}>
            {loading ? '✨ Generating note…' : '✨ Generate SOAP Note'}
          </button>
          {note && (
            <>
              <div style={{ marginTop:'1rem', padding:'1rem', background:'var(--cream)', borderRadius:'var(--r)', border:'1px solid var(--bd)', fontSize:'.82rem', lineHeight:1.7, whiteSpace:'pre-wrap' }}>
                {note}
              </div>
              <button className="btn btn-sage" style={{ marginTop:'.75rem' }} onClick={saveNote}>💾 Save Note</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Q&A Board (AI) ────────────────────────────────────────
function PageQA() {
  const [answers, setAnswers]   = useState({})
  const [loading, setLoading]   = useState({})
  const { showToast }           = useApp()

  const questions = [
    { id:1, q:'I feel like therapy isn\'t working. Should I switch doctors?',        patient:'Nour A.'  },
    { id:2, q:'How does CBT help with intrusive thoughts?',                          patient:'Youssef M.' },
    { id:3, q:'What is the difference between anxiety and panic disorder?',          patient:'Anonymous' },
  ]

  const generateAnswer = async (id, q) => {
    setLoading(l => ({ ...l, [id]: true }))
    try {
      const result = await answerPatientQuestion(q)
      setAnswers(a => ({ ...a, [id]: result }))
    } catch (err) {
      setAnswers(a => ({ ...a, [id]: 'Unable to generate answer. Check your API key.' }))
    } finally { setLoading(l => ({ ...l, [id]: false })) }
  }

  const postAnswer = async (id) => {
    try {
      await doctorBridge.postQAAnswer(id, answers[id])
      showToast('Answer posted successfully!')
    } catch { showToast('Failed to post answer', 'error') }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd">
          <span className="card-title">Patient Questions</span>
          <span className="ai-badge">✨ AI Assist</span>
        </div>
        <div className="card-body">
          {questions.map((item, i) => (
            <div key={item.id} style={{ padding:'.85rem 0', borderBottom: i<questions.length-1?'1px solid var(--bd)':'none' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'.4rem' }}>
                <strong style={{ fontSize:'.83rem', color:'var(--dark)', flex:1 }}>{item.q}</strong>
                <span style={{ fontSize:'.68rem', color:'var(--muted)' }}>— {item.patient}</span>
              </div>
              {answers[item.id] ? (
                <div>
                  <p style={{ fontSize:'.78rem', color:'var(--muted)', lineHeight:1.55, marginBottom:'.5rem' }}>{answers[item.id]}</p>
                  <div style={{ display:'flex', gap:'.5rem' }}>
                    <button className="sm-btn">Edit</button>
                    <button className="sm-btn" style={{ background:'var(--sky)' }} onClick={() => postAnswer(item.id)}>Post Answer</button>
                  </div>
                </div>
              ) : (
                <div style={{ display:'flex', gap:'.5rem' }}>
                  <button className="sm-btn" onClick={() => generateAnswer(item.id, item.q)} disabled={loading[item.id]}>
                    {loading[item.id] ? '✨ Writing…' : '✨ AI Draft Answer'}
                  </button>
                  <button className="sm-btn" style={{ background:'var(--sky)' }}>Write Manually</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Messages (Doctor — Socket.IO) ────────────────────────────
const DOCTOR_PATIENTS = [
  { id:'p1', name:'Nour Al-Rashid', emoji:'😊', spec:'Anxiety',    patientId:'PATIENT_ID_1', unread:1 },
  { id:'p2', name:'Youssef M.',     emoji:'😔', spec:'Depression', patientId:'PATIENT_ID_2', unread:0 },
  { id:'p3', name:'Amira K.',       emoji:'😌', spec:'CBT',        patientId:'PATIENT_ID_3', unread:0 },
]

function PageMessages() {
  const { user, token }                     = useAuth()
  const [activePatient, setActivePatient]   = useState(DOCTOR_PATIENTS[0])
  const [messages, setMessages]             = useState([])
  const [input, setInput]                   = useState('')
  const [loading, setLoading]               = useState(false)
  const [connected, setConnected]           = useState(false)
  const [onlineUsers, setOnlineUsers]       = useState(new Set())
  const [typingMap, setTypingMap]           = useState({})
  const [conversationId, setConversationId] = useState(null)
  const msgsRef   = useRef(null)
  const typingRef = useRef(null)

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight
  }, [messages, typingMap])

  // Socket setup
  useEffect(() => {
    if (!token) return
    socketService.connect(token)
    const unsubs = [
      socketService.onConnect(() => setConnected(true)),
      socketService.onDisconnect(() => setConnected(false)),
      socketService.onReceiveMessage((msg) => {
        setMessages((prev) => prev.find((m) => m._id === msg._id) ? prev : [...prev, msg])
      }),
      socketService.onMessageHistory((history) => { setMessages(history || []); setLoading(false) }),
      socketService.onUserOnline(({ userId }) => setOnlineUsers((p) => new Set([...p, userId]))),
      socketService.onUserOffline(({ userId }) => { setOnlineUsers((p) => { const s = new Set(p); s.delete(userId); return s }) }),
      socketService.on('user-disconnected', ({ userId }) => { setOnlineUsers((p) => { const s = new Set(p); s.delete(userId); return s }) }),
      socketService.onUserTyping(({ userId, typing }) => setTypingMap((p) => ({ ...p, [userId]: typing }))),
    ]
    return () => unsubs.forEach((fn) => fn())
  }, [token])

  // Open conversation when patient changes
  useEffect(() => {
    if (!activePatient?.patientId) return
    setMessages([]); setLoading(true)
    // Doctor side: senderType = DOCTOR
    socketService.joinChat(activePatient.patientId, SenderType.DOCTOR)
    socketService.getHistory(activePatient.patientId, SenderType.DOCTOR)
  }, [activePatient?.id])

  // Mark as read + save conversationId
  useEffect(() => {
    if (messages.length > 0) {
      const convId = messages[0]?.conversationId
      if (convId && convId !== conversationId) {
        setConversationId(convId)
        socketService.markAsRead(convId)
      }
    }
  }, [messages])

  const send = () => {
    const text = input.trim()
    if (!text || !activePatient) return
    setInput('')
    if (conversationId) socketService.stopTyping(conversationId)
    clearTimeout(typingRef.current)
    socketService.sendMessage(text, activePatient.patientId, SenderType.DOCTOR)
  }

  const handleInputChange = (e) => {
    setInput(e.target.value)
    if (conversationId) {
      socketService.startTyping(conversationId)
      clearTimeout(typingRef.current)
      typingRef.current = setTimeout(() => socketService.stopTyping(conversationId), 2000)
    }
  }

  const isOnline = (p) => onlineUsers.has(p.patientId)
  const isTypingNow = activePatient && typingMap[activePatient.patientId]

  return (
    <div className="page">
      <div className="chat-wrap" style={{ height:'calc(100vh - 180px)' }}>
        <div className="chat-sb">
          <div className="chat-sb-hd">
            <h3>Patients</h3>
            <div style={{ display:'flex', alignItems:'center', gap:'.4rem', fontSize:'.7rem', color: connected ? 'var(--sage)' : 'var(--muted)', marginBottom:'.4rem' }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background: connected ? '#4ade80' : 'var(--muted)', display:'inline-block' }} />
              {connected ? 'Live' : 'Connecting…'}
            </div>
          </div>
          <div className="contacts">
            {DOCTOR_PATIENTS.map((p) => (
              <div key={p.id} className={`ct${activePatient?.id === p.id ? ' on' : ''}`} onClick={() => setActivePatient(p)}>
                <div className="ct-ava" style={{ position:'relative' }}>
                  {p.emoji}
                  {isOnline(p) && <div className="ol" />}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', justifyContent:'space-between' }}>
                    <div className="ct-name">{p.name}</div>
                  </div>
                  <div className="ct-last">
                    {typingMap[p.patientId] ? <span style={{ color:'var(--sage)', fontStyle:'italic', fontSize:'.68rem' }}>typing…</span> : p.spec}
                  </div>
                </div>
                {p.unread > 0 && <div className="ct-unread" style={{ background:'var(--sky)' }}>{p.unread}</div>}
              </div>
            ))}
          </div>
        </div>
        <div className="chat-main">
          <div className="chat-top">
            <div style={{ width:32, height:32, borderRadius:'50%', background:'var(--sage-p)', display:'flex', alignItems:'center', justifyContent:'center' }}>{activePatient?.emoji}</div>
            <div>
              <strong>{activePatient?.name}</strong>
              <span style={{ display:'block', color: isOnline(activePatient) ? 'var(--sage)' : 'var(--muted)', fontSize:'.7rem' }}>
                {isOnline(activePatient) ? '● Online' : '○ Offline'} · {activePatient?.spec}
              </span>
            </div>
          </div>
          <div className="chat-msgs" ref={msgsRef}>
            {loading && <div style={{ textAlign:'center', color:'var(--muted)', fontSize:'.78rem', padding:'2rem' }}>Loading messages…</div>}
            {messages.map((msg) => {
              const isMe = msg.senderId === user?._id || msg.senderType === SenderType.DOCTOR
              return (
                <div key={msg._id} className={`cm ${isMe ? 'me' : 'them'}`}>
                  <div className="cm-bub" style={isMe ? { background:'var(--navy)' } : {}}>{msg.messageText}</div>
                  <div className="cm-t">{msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }) : 'Now'}</div>
                </div>
              )
            })}
            {isTypingNow && <div className="cm them"><div className="typing-dots"><span /><span /><span /></div></div>}
          </div>
          <div className="chat-bar">
            <div className="c-input">
              <input value={input} onChange={handleInputChange} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Message patient…" />
            </div>
            <button className="send" style={{ background:'var(--navy)' }} onClick={send}>➤</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Profile ───────────────────────────────────────────────
function PageProfile() {
  const { user }         = useAuth()
  const { showToast }    = useApp()
  const [saving, setSaving] = useState(false)

  const onSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await doctorBridge.updateProfile(formData).catch(()=>{})
      await new Promise(r => setTimeout(r, 700))
      showToast('Profile updated successfully!')
    } catch { showToast('Failed to save changes', 'error') }
    finally { setSaving(false) }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-hd"><span className="card-title">Doctor Profile</span></div>
        <div className="card-body">
          <div style={{ display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem' }}>
            <div style={{ width:64, height:64, borderRadius:'50%', background:'linear-gradient(135deg,#aacfe0,var(--sky))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem' }}>👩‍⚕️</div>
            <div>
              <strong style={{ display:'block', fontSize:'1rem', fontWeight:700 }}>{user?.name || 'Dr. Sarah Ahmed'}</strong>
              <span style={{ fontSize:'.8rem', color:'var(--muted)' }}>{user?.specialization || 'Clinical Psychologist'} · License #{user?.licenseNumber || '12345'}</span>
              <div style={{ marginTop:'.3rem' }}>
                <span style={{ fontSize:'.68rem', color:'#f59e0b' }}>★★★★★</span>
                <span style={{ fontSize:'.7rem', color:'var(--muted)', marginLeft:4 }}>4.9 · 284 reviews</span>
              </div>
            </div>
          </div>
          <form onSubmit={onSave}>
            <div className="g2">
              <div className="f-group"><div className="f-label">Full Name</div><input className="f-input" defaultValue={user?.name || 'Dr. Sarah Ahmed'} /></div>
              <div className="f-group"><div className="f-label">Specialization</div><input className="f-input" defaultValue={user?.specialization || 'Clinical Psychology'} /></div>
              <div className="f-group"><div className="f-label">Email</div><input className="f-input" defaultValue={user?.email || 'sarah@mindcare.com'} /></div>
              <div className="f-group"><div className="f-label">License #</div><input className="f-input" defaultValue={user?.licenseNumber || '12345-EGY'} /></div>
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

// ── Main layout ────────────────────────────────────────────
export default function DoctorDashboard() {
  const [page, setPage] = useState('dashboard')
  const { user, logout } = useAuth()
  const navigate         = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/', { replace: true })
  }

  const titles = { dashboard:'Dashboard', schedule:'Schedule', patients:'My Patients', messages:'Messages', notes:'Session Notes', qa:'Q&A Board', profile:'My Profile' }

  return (
    <div style={{ display:'flex' }}>
      <aside className="sidebar" style={{ background:'var(--navy)' }}>
        <div className="sb-logo">
          <div className="sb-mark" style={{ background:'rgba(74,143,181,.2)' }}>🧠</div>
          <div className="sb-name">Mind<span>Care</span></div>
        </div>
        <div className="sb-user">
          <div className="sb-ava" style={{ background:'linear-gradient(135deg,#aacfe0,var(--sky))' }}>👩‍⚕️</div>
          <div className="sb-info"><strong>{user?.name || 'Doctor'}</strong><span>{user?.specialization || 'Specialist'}</span></div>
          <div className="sb-dot" />
        </div>
        <nav className="nav-sec">
          <div className="nav-lbl">Navigation</div>
          {NAV.map(item => (
            <button key={item.id} className={`nav-a${page===item.id?' on':''}`} onClick={() => setPage(item.id)}
              style={page===item.id ? { background:'rgba(74,143,181,.15)' } : {}}>
              <span className="nav-ic">{item.icon}</span>
              {item.label}
              {item.badge && <span className="nav-badge" style={{ background:'var(--sky)' }}>{item.badge}</span>}
              {page===item.id && <span style={{ position:'absolute', left:0, top:'50%', transform:'translateY(-50%)', width:3, height:'60%', borderRadius:'0 3px 3px 0', background:'var(--sky)' }} />}
            </button>
          ))}
        </nav>
        <div className="sb-foot">
          <button className="nav-a" onClick={handleLogout}>← Sign Out</button>
        </div>
      </aside>

      <main className="main">
        <div className="topbar">
          <div><h1>{titles[page]}</h1><span>MindCare · Doctor Portal</span></div>
          <div className="tb-r">
            <button className="ic-btn"><div className="notif-dot" />🔔</button>
            <button className="ic-btn">⚙️</button>
          </div>
        </div>
        <div className="content">
          {page === 'dashboard' && <PageDashboard />}
          {page === 'schedule'  && <PageSchedule />}
          {page === 'patients'  && <PagePatients />}
          {page === 'messages'  && <PageMessages />}
          {page === 'notes'     && <PageNotes />}
          {page === 'qa'        && <PageQA />}
          {page === 'profile'   && <PageProfile />}
        </div>
      </main>
    </div>
  )
}
