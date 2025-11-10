import api from './axios.js'

export const loginUser = async (credentials) => {
  const { data } = await api.post('/auth/login', credentials)
  return data.data
}

export const registerUser = async (payload) => {
  const { data } = await api.post('/auth/register', payload)
  return data.data
}

export const fetchArticles = async (params) => {
  const { data } = await api.get('/articles', { params })
  return data
}

export const fetchArticle = async (id) => {
  const { data } = await api.get(`/articles/${id}`)
  return data.data
}

export const createArticle = async (payload) => {
  const { data } = await api.post('/articles', payload)
  return data.data
}

export const updateArticle = async (id, payload) => {
  const { data } = await api.put(`/articles/${id}`, payload)
  return data.data
}

export const deleteArticle = async (id) => {
  const { data } = await api.delete(`/articles/${id}`)
  return data
}

export const summarizeArticle = async (id) => {
  const { data } = await api.post(`/articles/${id}/summarize`)
  return data.data
}

export const fetchUsers = async () => {
  const { data } = await api.get('/users')
  return data.data
}

