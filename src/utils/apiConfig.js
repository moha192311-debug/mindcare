/**
 * ═══════════════════════════════════════════════════════════
 *  MindCare — API Bridge
 *
 *  ده الملف الوحيد اللي هتعدله لما الباك اند يبعت الـ API.
 *
 *  دلوقتي: كل function بترجع mock data فوراً.
 *
 *  لما الباك اند يبعت endpoint معين، بدّل الـ mock بـ:
 *    import { patientAPI } from './backendAPI'
 *    getDashboard: () => patientAPI.getDashboard(),
 *
 *  مفيش أي ملف تاني محتاج يتعدل.
 * ═══════════════════════════════════════════════════════════
 */

import { MOCK } from '@utils/mockData'

// simulate network delay (أشيلها في production)
const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms))

// ── Patient API ────────────────────────────────────────────
export const patientBridge = {

  getDashboard: async () => {
    await delay()
    return MOCK.patient.dashboard
    // TODO: return patientAPI.getDashboard()
  },

  getAppointments: async () => {
    await delay()
    return { appointments: MOCK.patient.appointments }
    // TODO: return patientAPI.getAppointments()
  },

  bookAppointment: async (data) => {
    await delay(600)
    console.log('[MOCK] bookAppointment:', data)
    return { success: true, appointment: { id: 'mock-' + Date.now(), ...data } }
    // TODO: return patientAPI.bookAppointment(data)
  },

  cancelAppointment: async (id) => {
    await delay()
    console.log('[MOCK] cancelAppointment:', id)
    return { success: true }
    // TODO: return patientAPI.cancelAppointment(id)
  },

  rescheduleAppointment: async (id, data) => {
    await delay()
    console.log('[MOCK] reschedule:', id, data)
    return { success: true }
    // TODO: return patientAPI.rescheduleAppointment(id, data)
  },

  getMoodHistory: async () => {
    await delay()
    return { entries: MOCK.patient.moodHistory }
    // TODO: return patientAPI.getMoodHistory()
  },

  logMood: async (data) => {
    await delay(600)
    console.log('[MOCK] logMood:', data)
    return { success: true }
    // TODO: return patientAPI.logMood(data)
  },

  getTreatmentPlan: async () => {
    await delay()
    return { tasks: MOCK.patient.treatmentTasks }
    // TODO: return patientAPI.getTreatmentPlan()
  },

  updateTaskStatus: async (taskId, completed) => {
    await delay(300)
    console.log('[MOCK] task update:', taskId, completed)
    return { success: true }
    // TODO: return patientAPI.updateTaskStatus(taskId, completed)
  },

  getQAQuestions: async () => {
    await delay()
    return { questions: MOCK.patient.qaQuestions }
    // TODO: return qaAPI.getQuestions()
  },

  submitQuestion: async (data) => {
    await delay(700)
    console.log('[MOCK] submitQuestion:', data)
    return { success: true }
    // TODO: return qaAPI.submitQuestion(data)
  },

  getProfile: async () => {
    await delay()
    return { profile: MOCK.patient.profile }
    // TODO: return patientAPI.getProfile()
  },

  updateProfile: async (data) => {
    await delay(700)
    console.log('[MOCK] updateProfile:', data)
    return { success: true, profile: data }
    // TODO: return patientAPI.updateProfile(data)
  },

  getDoctors: async () => {
    await delay()
    return { doctors: MOCK.doctors }
    // TODO: return patientAPI.getDoctors()
  },
}

// ── Doctor API ─────────────────────────────────────────────
export const doctorBridge = {

  getDashboard: async () => {
    await delay()
    return MOCK.doctor.dashboard
    // TODO: return doctorAPI.getDashboard()
  },

  getSchedule: async () => {
    await delay()
    return { sessions: MOCK.doctor.schedule }
    // TODO: return doctorAPI.getSchedule()
  },

  getPatients: async () => {
    await delay()
    return { patients: MOCK.doctor.patients }
    // TODO: return doctorAPI.getPatients()
  },

  saveSessionNote: async (data) => {
    await delay(600)
    console.log('[MOCK] saveSessionNote:', data)
    return { success: true }
    // TODO: return doctorAPI.createSessionNote(data)
  },

  postQAAnswer: async (questionId, answer) => {
    await delay(600)
    console.log('[MOCK] postAnswer:', questionId, answer)
    return { success: true }
    // TODO: return qaAPI.postAnswer(questionId, answer)
  },

  getProfile: async () => {
    await delay()
    return { profile: MOCK.doctor.profile }
    // TODO: return doctorAPI.getProfile()
  },

  updateProfile: async (data) => {
    await delay(700)
    console.log('[MOCK] doctor updateProfile:', data)
    return { success: true, profile: data }
    // TODO: return doctorAPI.updateProfile(data)
  },
}

// ── Auth API ───────────────────────────────────────────────
export const authBridge = {

  login: async ({ email, password }) => {
    await delay(800)
    // Mock: قبل ما الباك اند يبعت الـ endpoint
    // بيرجع user حسب الـ email keyword
    const isDoctor = email.toLowerCase().includes('doctor') || email.toLowerCase().includes('dr')
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        _id:   'mock-user-' + Date.now(),
        name:  isDoctor ? 'Dr. Sarah Ahmed' : 'Sarah Al-Rashid',
        email,
        role:  isDoctor ? 'doctor' : 'patient',
        specialization: isDoctor ? 'Clinical Psychology' : undefined,
      },
    }
    // TODO: return authAPI.login({ email, password })
  },

  register: async (data) => {
    await delay(900)
    console.log('[MOCK] register:', data)
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        _id:   'mock-user-' + Date.now(),
        name:  data.name,
        email: data.email,
        role:  data.role,
        specialization: data.specialization,
        licenseNumber:  data.licenseNumber,
      },
    }
    // TODO: return authAPI.register(data)
  },

  logout: async () => {
    await delay(200)
    return { success: true }
    // TODO: return authAPI.logout()
  },

  getMe: async () => {
    // لو مفيش token حقيقي، ارمي error عشان الـ AuthContext يعرف
    const saved = localStorage.getItem('mc_user')
    if (!saved) throw new Error('No user stored')
    return { user: JSON.parse(saved) }
    // TODO: return authAPI.getMe()
  },
}
