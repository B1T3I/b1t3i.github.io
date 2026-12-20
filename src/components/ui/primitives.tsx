import Link from 'next/link'
import { ArrowUpRight, Clock3, SearchX, TriangleAlert, ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'
type Content = { children: ReactNode }
export function Container({ children, className }: Content & { className?: string }) {
  return <div className={cn('container-frame', className)}>{children}</div>
}
export function Badge({ children }: Content) {
  return <span className="badge">{children}</span>
}
export function Button({
  href,
  children,
  secondary,
  back,
}: Content & { href: string; secondary?: boolean; back?: boolean }) {
  return (
    <Link href={href} className={cn('button', secondary && 'secondary')}>
      {back && <ArrowLeft size={18} />}
      {children}
      {!back && !secondary && <ArrowUpRight size={19} strokeWidth={2.5} />}
    </Link>
  )
}
export function Skeleton() {
  return (
    <div role="status" className="skeleton">
      <span className="sr-only">Carregando o acervo</span>
    </div>
  )
}
export function EmptyState() {
  return (
    <div className="empty" role="status">
      <SearchX />
      <b>Nenhum resultado encontrado</b>
      <p>Experimente outro nome, equipe ou ano.</p>
    </div>
  )
}
export function ErrorState({ reset }: { reset: () => void }) {
  return (
    <div className="empty">
      <TriangleAlert />
      <h1>Falha ao abrir o acervo</h1>
      <button className="button" onClick={reset}>
        Tentar novamente
      </button>
    </div>
  )
}
export function ComingSoon({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Container className="temporary">
      <Badge>
        <Clock3 size={15} /> Em desenvolvimento
      </Badge>
      <h1>{title}</h1>
      {children ?? <p>Estamos preparando esta parte do acervo.</p>}
      <Button href="/" back>
        Voltar ao início
      </Button>
    </Container>
  )
}
