import Link from 'next/link'
import { Logo } from './logo'
import { navigation, institution } from '@/config/navigation'
import { Container } from '@/components/ui/primitives'
export function Footer() {
  return (
    <footer>
      <Container>
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Um acervo independente da história competitiva do Counter-Strike, do 1.6 ao CS2.</p>
          </div>
          {[navigation, institution].map((group, i) => (
            <nav key={i} aria-label={i ? 'Institucional' : 'Rodapé'}>
              <h2>{i ? 'Institucional' : 'Navegação'}</h2>
              {group.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.name}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} CS Legacy</span>
          <span>
            Projeto independente, sem vínculo com a Valve. Marcas e imagens pertencem aos
            respectivos titulares.
          </span>
        </div>
      </Container>
    </footer>
  )
}
