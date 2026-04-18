/**
 * ═══════════════════════════════════════════════════════════
 *  MindCare — AI Service (Anthropic Claude)
 *
 *  For DEVELOPMENT: calls Anthropic directly via VITE_ANTHROPIC_API_KEY
 *  For PRODUCTION:  change BASE_URL to your backend proxy endpoint
 *                   and remove the x-api-key header.
 *
 *  Backend proxy example (Express):
 *    app.post('/api/ai', async (req, res) => {
 *      const response = await fetch('https://api.anthropic.com/v1/messages', {
 *        method: 'POST',
 *        headers: {
 *          'Content-Type': 'application/json',
 *          'x-api-key': process.env.ANTHROPIC_API_KEY,
 *          'anthropic-version': '2023-06-01',
 *        },
 *        body: JSON.stringify(req.body),
 *      })
 *      res.json(await response.json())
 *    })
 * ═══════════════════════════════════════════════════════════
 */

const BASE_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-4-20250514'
const API_KEY = import.meta.env?.VITE_ANTHROPIC_API_KEY ?? ''

/**
 * Core Claude call — used by all AI helpers below.
 */
async function callClaude(userMessage, systemPrompt = '', history = []) {
  const messages = [...history, { role: 'user', content: userMessage }]

  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model: MODEL, max_tokens: 1024, system: systemPrompt, messages }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message ?? `HTTP ${response.status}`)
  }

  const data = await response.json()
  return data.content?.find((b) => b.type === 'text')?.text ?? ''
}

/** AI wellness assistant chat for patients */
export async function getAIWellnessReply(userMessage, chatHistory = []) {
  const system = `You are MindCare's AI wellness assistant — warm, empathetic, and professional.
Your role is to provide emotional support, psychoeducation, and coping strategies.
You are NOT a replacement for a licensed therapist.
Always encourage users to speak with a real therapist for serious concerns.
Keep replies concise (2-4 sentences) and compassionate.`

  const history = chatHistory.map((msg) => ({
    role: msg.from === 'me' ? 'user' : 'assistant',
    content: msg.text,
  }))

  return callClaude(userMessage, system, history)
}

/** AI-generated SOAP session note for doctors */
export async function generateSessionNote(patientName, sessionDetails) {
  const system = `You are a clinical documentation assistant for mental health professionals.
Generate concise, professional SOAP-style session notes.
Use clinical language. Be objective. Keep PHI minimal.`

  const prompt = `Generate a brief session note for patient "${patientName}".
Session details provided by the doctor: ${sessionDetails}
Format: Subjective / Objective / Assessment / Plan (each 1-2 sentences).`

  return callClaude(prompt, system)
}

/** AI-suggested treatment plan */
export async function suggestTreatmentPlan(symptoms, goals) {
  const system = `You are a clinical decision-support tool for licensed mental health professionals.
Provide evidence-based treatment suggestions only. Always recommend professional oversight.`

  const prompt = `Patient presents with: ${symptoms}.
Their stated goals are: ${goals}.
Suggest a brief evidence-based treatment plan outline (3-5 bullet points).`

  return callClaude(prompt, system)
}

/** AI-drafted answer to a patient Q&A question */
export async function answerPatientQuestion(question) {
  const system = `You are a knowledgeable mental health educator.
Answer questions clearly and compassionately in plain language.
Always clarify you are an AI and recommend professional consultation for personal situations.
Keep answers under 150 words.`

  return callClaude(question, system)
}
