import { test, expect, afterEach } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import { searchIndex } from '@/services/archive'
import { SearchPanel } from '@/components/search/search-dialog'
afterEach(cleanup)
test('pesquisa por nome e navegação entre campo e resultado', async () => {
  render(<SearchPanel entries={await searchIndex()} />)
  const field = screen.getByRole('searchbox')
  fireEvent.change(field, { target: { value: 'Kovac' } })
  const link = screen.getByRole('link')
  expect(link.getAttribute('href')).toBe('/jogadores/niko')
  fireEvent.keyDown(field, { key: 'ArrowDown' })
  expect(document.activeElement).toBe(link)
  fireEvent.keyDown(link, { key: 'ArrowUp' })
  expect(document.activeElement).toBe(field)
})
test('sem correspondência mostra estado vazio', async () => {
  render(<SearchPanel entries={await searchIndex()} />)
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'xyz999' } })
  expect(screen.queryAllByRole('link')).toHaveLength(0)
  expect(screen.getByText('Nenhum resultado encontrado')).toBeTruthy()
})
