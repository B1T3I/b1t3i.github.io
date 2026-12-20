import type { Category, Slide, Tool } from '@/types/archive'
export const slides: Slide[] = [
  {
    label: 'Especial',
    tag: 'FURIA',
    lines: ['O Brasil', 'voltou ao', 'topo'],
    description:
      'Em novembro de 2025, a FURIA chegou ao primeiro lugar do ranking mundial da HLTV.',
    cta: 'Explore a conquista',
    href: '/artigos/furia-no-topo',
    image: '/images/banners/furia.webp',
    alt: 'FalleN ergue uma taça ao lado dos companheiros da FURIA sob uma chuva de confetes dourados.',
    style: 'furia',
  },
  {
    label: 'Dinastias',
    tag: 'Dinamarca',
    lines: ['A era da', '', 'Astralis'],
    description:
      'Quatro Majors e três títulos consecutivos. A dinastia dinamarquesa que redefiniu o Counter-Strike.',
    cta: 'Conhecer a equipe',
    href: '/equipes/astralis',
    image: '/images/players/device.webp',
    alt: 'device em competição pela Astralis.',
    style: 'astralis',
  },
  {
    label: 'Lendas',
    tag: 'Ucrânia',
    lines: ['A lenda', '', 's1mple'],
    description:
      'De Kiev ao título de Estocolmo com a NAVI. Conheça a trajetória de Oleksandr Kostyliev.',
    cta: 'Conhecer a lenda',
    href: '/jogadores/s1mple',
    image: '/images/players/s1mple.webp',
    alt: 's1mple concentrado diante do monitor com a camisa da NAVI.',
    style: 'simple',
  },
  {
    label: 'Majors',
    tag: 'Copenhagen 2024',
    lines: ['O primeiro', 'Major do', 'CS2'],
    description:
      'Na final em Copenhague, a NAVI superou a FaZe e abriu uma nova era no Counter-Strike.',
    cta: 'Explorar o Major',
    href: '/majors/copenhagen-2024',
    image: '/images/banners/copenhagen.webp',
    alt: 'Jogadores da NAVI com o troféu no palco diante da torcida.',
    style: 'copenhagen',
  },
]
export const categories: Category[] = [
  {
    slug: 'majors',
    label: 'Majors',
    caption: 'As grandes decisões',
    image: '/images/tournaments/paris.webp',
    color: '#f1802e',
  },
  {
    slug: 'equipes',
    label: 'Equipes',
    caption: 'Rivalidades e dinastias',
    image: '/images/teams/vitality.webp',
    color: '#db4444',
  },
  {
    slug: 'jogadores',
    label: 'Jogadores',
    caption: 'Os nomes que fizeram história',
    image: '/images/players/zywoo.webp',
    color: '#4d86de',
  },
  {
    slug: 'brasil',
    label: 'Brasil',
    caption: 'Dois títulos e uma paixão',
    image: '/images/teams/furia.webp',
    color: '#20af71',
  },
  {
    slug: 'ferramentas',
    label: 'Ferramentas',
    caption: 'Desafios e simuladores',
    image: '/images/players/niko.webp',
    color: '#b399ff',
  },
]
export const tools: Tool[] = [
  { name: 'Comparador de jogadores', icon: 'player' },
  { name: 'Comparador de equipes', icon: 'teams' },
  { name: 'Dream Team', icon: 'dream' },
  { name: 'Simulador de Majors', icon: 'bracket' },
  { name: 'Quiz diário', icon: 'quiz' },
  { name: 'Calculadora de eDPI', icon: 'mouse' },
]
