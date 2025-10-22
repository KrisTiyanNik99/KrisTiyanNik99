import { api } from './client'

export async function getEntities() {
  const res = await api.get('/api/entities')
  // Expect backend to return array of entity names
  return res.data
}

export async function generateEntity(payload) {
  // payload: { entityName, fields: [{ fieldName, fieldType }] }
  const res = await api.post('/api/generate', payload)
  return res.data
}
