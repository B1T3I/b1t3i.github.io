import { temporary } from '@/lib/seo/site'
import { Container } from '@/components/ui/primitives'
import { searchIndex } from '@/services/archive'
import { SearchPanel } from '@/components/search/search-dialog'
export const metadata = temporary('Buscar no acervo')
import { connection } from 'next/server'
export default async function Page() {
  if (process.env.CS_DATA_SOURCE === 'database') await connection()
  return (
    <Container className="temporary">
      <h1>Buscar no acervo</h1>
      <SearchPanel entries={await searchIndex()} />
    </Container>
  )
}
