import { temporary } from '@/lib/seo/site'
import { Container } from '@/components/ui/primitives'
import { searchIndex } from '@/services/archive'
import { SearchPanel } from '@/components/search/search-dialog'
export const metadata = temporary('Buscar no acervo')
export default async function Page() {
  return (
    <Container className="temporary">
      <h1>Buscar no acervo</h1>
      <SearchPanel entries={await searchIndex()} />
    </Container>
  )
}
