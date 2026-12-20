import assert from 'node:assert/strict'
import { test, after } from 'node:test'
import { Prisma, PrismaClient } from '@prisma/client'
import { client, requireDevelopment } from '../../src/repositories/client'
import { history } from '../../src/repositories/history'
import { archive } from '../../src/repositories/local'
import { databaseArchive } from '../../src/repositories/postgres'
import { homeData, searchIndex } from '../../src/services/archive'
import { protect } from '../../src/services/authorization'
import { databaseEditions } from '../../src/repositories/major-db'
import { localEditions } from '../../src/repositories/major-local'
import { quintet } from '../../prisma/catalog'
requireDevelopment()
const db = client(),
  h = history(db)
after(() => db.$disconnect())
test('conexão e RLS', async () => {
  const tables = await db.$queryRaw<
    { name: string; secure: boolean }[]
  >`SELECT tablename AS name,rowsecurity AS secure FROM pg_tables WHERE schemaname=current_schema() AND tablename <> '_prisma_migrations'`
  assert.ok(tables.length >= 20 && tables.every((t) => t.secure))
  for (const name of Object.values(Prisma.ModelName)) {
    const [row] = await db.$queryRawUnsafe<{ n: number }[]>(
      'SELECT count(*)::integer AS n FROM "' + name + '"',
    )
    console.log(name, row.n)
  }
})
test('falha de conexão não troca para arquivos', async () => {
  const offline = new PrismaClient({
    datasourceUrl: 'postgresql://127.0.0.1:1/unavailable?connect_timeout=1',
  })
  try {
    await assert.rejects(history(offline).majors(), Prisma.PrismaClientInitializationError)
  } finally {
    await offline.$disconnect()
  }
})
test('perfil público não grava', async () => {
  const guard = protect('edit', async () => new Response('bad'))
  assert.equal((await guard(new Request('http://localhost', { method: 'POST' }))).status, 403)
})
test('transferência preserva quinteto e títulos', async () => {
  const career = await h.career('fallen')
  for (const org of ['luminosity', 'sk', 'furia'])
    assert.ok(career.some((r) => r.roster.orgId === org))
  const [sk] = await h.rosters('sk', new Date('2016-07-01'), new Date('2016-07-31'))
  assert.deepEqual(sk.members.map((m) => m.player.id).sort(), [...quintet].sort())
  assert.deepEqual(
    (await h.titles('br-2016')).map((t) => t.orgId),
    ['luminosity', 'sk'],
  )
  assert.equal(
    (await h.identity('astralis', new Date('2026-12-20')))?.logo?.path,
    '/logos/teams/astralis-2016.svg',
  )
})
test('Majors, finais, inscrições e nacionalidades', async () => {
  const majors = await h.majors()
  assert.equal(majors.length, 25)
  assert.ok(majors.every((m) => m.participants.length === 2 && m.participants[0].place === 1))
  assert.equal(majors.at(-1)?.participants[0].orgId, 'furia')
  const [top] = await h.leaders()
  assert.equal(top.orgId, 'astralis')
  assert.equal(top._count.orgId, 4)
  const teams = await h.participants('columbus-2016')
  assert.equal(teams.length, 16)
  assert.deepEqual(teams[0].entries.map((e) => e.player.id).sort(), [...quintet].sort())
  const [final] = await h.matches('columbus-2016', 'Final')
  assert.deepEqual([final.a.orgId, final.b.orgId, final.winner], ['luminosity', 'navi', 'A'])
  assert.ok((await h.nationality('Brasil')).some((r) => r.player.nick === 'FalleN'))
  assert.equal((await h.players('GeT_RiGhT'))[0].id, 'get-right')
  assert.equal((await h.players('get-right'))[0].nick, 'GeT_RiGhT')
})
test('integridade de placar, FK, slug, datas e estatísticas', async () => {
  const where = { id: 'columbus-2016-final' }
  const reject = async (op: (tx: Prisma.TransactionClient) => Promise<unknown>) => {
    await assert.rejects(
      db.$transaction(
        async (tx) => {
          await op(tx)
          throw Error('Escrita inválida aceita')
        },
        { timeout: 20000 },
      ),
      (e) =>
        (e instanceof Prisma.PrismaClientKnownRequestError &&
          ['P2002', 'P2003', 'P2004'].includes(e.code)) ||
        e instanceof Prisma.PrismaClientUnknownRequestError,
    )
  }
  await reject((tx) => tx.player.create({ data: { id: 'fallen', nick: 'FalleN' } }))
  await reject((tx) => tx.player.create({ data: { id: 'Slug errado', nick: '?' } }))
  await reject((tx) => tx.match.update({ where, data: { winner: 'B' } }))
  await reject((tx) => tx.match.update({ where, data: { bId: 'singapore-2026-navi' } }))
  await reject((tx) =>
    tx.roster.update({
      where: { id: 'cologne-2016-sk' },
      data: { start: new Date('2017-01-01'), end: new Date('2016-01-01') },
    }),
  )
  await reject((tx) => tx.playerStat.updateMany({ data: { kills: -1 } }))
  await reject((tx) => tx.playerStat.updateMany({ data: { kast: 101 } }))
  await reject((tx) => tx.playerStat.updateMany({ data: { rating: 1, ratingVersion: null } }))
})
test('Home, créditos e pesquisa equivalentes', async () => {
  const sql = await databaseArchive()
  const plain = (v: unknown) => JSON.parse(JSON.stringify(v))
  assert.deepEqual(plain(await homeData(sql)), plain(await homeData(archive)))
  assert.deepEqual(await searchIndex(sql), await searchIndex(archive))
  assert.deepEqual(await sql.credits(), await archive.credits())
})

test('pôsteres e quintetos preservados nos dois modos', async () => {
  const ordered = (rows: ReturnType<typeof localEditions>) =>
    rows.map((e) => ({ ...e, lineup: e.lineup.slice().sort() }))
  assert.deepEqual(ordered(await databaseEditions()), ordered(localEditions()))
})
