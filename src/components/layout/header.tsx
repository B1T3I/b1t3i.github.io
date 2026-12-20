import { Logo } from './logo'
import { Container } from '@/components/ui/primitives'
import { DesktopNavigation, MobileNavigation } from '@/components/navigation/nav'
import { SearchDialog } from '@/components/search/search-dialog'
import { searchIndex } from '@/services/archive'
export async function Header() {
  const entries = await searchIndex()
  return (
    <header className="header">
      <Container className="header-inner">
        <Logo />
        <DesktopNavigation />
        <div className="actions">
          <SearchDialog entries={entries} />
          <MobileNavigation />
        </div>
      </Container>
    </header>
  )
}
