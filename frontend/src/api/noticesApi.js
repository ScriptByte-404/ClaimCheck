import api from './authApi'

export const noticesApi = {
  list: async () => (await api.get('/notices')).data,
  create: async (notice) => (await api.post('/notices', notice)).data,
  update: async (id, notice) => (await api.put('/notices/' + id, notice)).data,
  remove: async (id) => (await api.delete('/notices/' + id)).data,
}
