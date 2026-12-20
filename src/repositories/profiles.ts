import { client } from './client'
export function profileById(id: string) {
  return client().profile.findUnique({ where: { id }, select: { enabled: true, role: true } })
}
