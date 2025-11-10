import axios from 'axios'
import { GoogleGenerativeAI } from '@google/generative-ai'

const summarizeMock = (content) => {
  if (!content) return 'No content provided.'
  const trimmed = content.trim()
  if (trimmed.length <= 120) return `${trimmed}...`
  return `${trimmed.slice(0, 120)}...`
}

const summarizeOpenAI = async (content) => {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    return summarizeMock(content)
  }
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Summarize article content in 5-6 concise sentences.' },
        { role: 'user', content }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 15000
    }
  )

  const summary =
    response.data?.choices?.[0]?.message?.content?.trim() || summarizeMock(content)
  return summary
}

const summarizeGemini = async (content) => {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return summarizeMock(content)
  }
  try {
    const client = new GoogleGenerativeAI(apiKey)
    const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' })
    const result = await model.generateContent([
      'Summarize article content in 5-6 concise sentences.',
      content
    ])
    const summary = result.response?.text?.()?.trim()
    return summary || summarizeMock(content)
  } catch (error) {
    console.error('Gemini summarization failed, falling back to mock:', error.message)
    return summarizeMock(content)
  }
}

export const summarizeContent = async (content) => {
  const provider = (process.env.LLM_PROVIDER || 'mock').toLowerCase()
  if (provider === 'openai') {
    return summarizeOpenAI(content)
  }
  if (provider === 'gemini') {
    return summarizeGemini(content)
  }
  return summarizeMock(content)
}

