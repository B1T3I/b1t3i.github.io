// Prévia apenas. A etapa 01 não escreve em PostgreSQL.
import { archive } from '../src/repositories/local'
export async function seedPreview() {
  const [teams, players, majors] = await Promise.all([
    archive.teams.list(),
    archive.players.list(),
    archive.majors.list(),
  ])
  return { teams: teams.length, players: players.length, majors: majors.length }
}
