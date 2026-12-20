import { Button, Container } from '@/components/ui/primitives'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Container className="temporary">
          <span className="eyebrow">Erro 404</span>
          <h1>Página não encontrada</h1>
          <p>O endereço não corresponde a um item do acervo.</p>
          <Button href="/" back>
            Voltar ao início
          </Button>
        </Container>
      </main>
      <Footer />
    </>
  )
}
