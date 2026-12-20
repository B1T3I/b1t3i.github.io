import type { Category, Slide, Tool } from '@/types/archive'
export const brazil = {
  image: '/images/brazil/torcida.webp',
  alt: 'Torcida com bandeiras brasileiras na arena de Counter-Strike.',
  label: 'Especial Brasil',
  title: 'O coração do',
  subtitle: 'CS',
  accent: 'brasileiro',
  description:
    'Do MIBR na ESWC de 2006 à FURIA em Singapura, vinte anos de história entre o 1.6 e o CS2.',
  href: '/brasil',
  cta: 'Explorar nossa história',
}
export const slides: Slide[] = [
  {
    label: 'Especial',
    tag: 'Singapura · 2026',
    lines: ['O Brasil', 'voltou ao', 'topo'],
    description:
      'Em Singapura, a FURIA venceu a NAVI por 3 a 1 e conquistou seu primeiro Major. Foi o terceiro de FalleN.',
    cta: 'Reviver a final',
    href: '/artigos/singapura-2026',
    image: '/images/banners/furia.webp',
    alt: 'Foto de arquivo da FURIA. FalleN ergue uma taça ao lado dos companheiros da FURIA sob uma chuva de confetes dourados.',
    style: 'furia',
    caption: 'Foto de arquivo da FURIA · evento não identificado',
  },
  {
    label: 'Dinastias',
    tag: 'Dinamarca',
    lines: ['A era da', '', 'Astralis'],
    description:
      'Quatro Majors, três deles consecutivos. A dinastia dinamarquesa que redefiniu o Counter-Strike.',
    cta: 'Conhecer a equipe',
    href: '/equipes/astralis',
    image: '/images/banners/astralis-katowice-2019.webp',
    alt: 'Jogadores da Astralis se abraçam junto à taça do Major de Katowice de 2019.',
    style: 'astralis',
  },
  {
    label: 'Lendas',
    tag: 'Ucrânia',
    lines: ['A lenda', '', 's1mple'],
    description:
      'Em 2021, s1mple venceu o Major de Estocolmo com a NAVI. Conheça a trajetória do ucraniano.',
    cta: 'Conhecer a lenda',
    href: '/jogadores/s1mple',
    image: '/images/banners/s1mple-katowice-2019.webp',
    alt: 's1mple com a camisa da NAVI na IEM Katowice de 2019.',
    style: 'simple',
    caption: 'Foto de arquivo · Katowice, 2019',
  },
  {
    label: 'Majors',
    tag: 'Copenhagen 2024',
    lines: ['O primeiro', 'Major do', 'CS2'],
    description:
      'Na final em Copenhague, a NAVI superou a FaZe e abriu uma nova era no Counter-Strike.',
    cta: 'Explorar o Major',
    href: '/majors/copenhagen-2024',
    image: '/images/banners/pgl-copenhagen-2024.webp',
    alt: 'Palco e arquibancadas do PGL Major de Copenhague em março de 2024.',
    style: 'copenhagen',
  },
]
export const categories: Category[] = [
  {
    slug: 'majors',
    label: 'Majors',
    caption: 'As grandes decisões',
    image: '/images/majors/pgl-copenhagen-arena-2024.webp',
    color: '#f1802e',
  },
  {
    slug: 'equipes',
    label: 'Equipes',
    caption: 'Rivalidades e dinastias',
    image: '/images/teams/vitality-paris-2023.webp',
    color: '#db4444',
  },
  {
    slug: 'jogadores',
    label: 'Jogadores',
    caption: 'Os nomes que fizeram história',
    image: '/images/players/zywoo-vitality-2023.webp',
    color: '#4d86de',
  },
  {
    slug: 'brasil',
    label: 'Brasil',
    caption: 'De Columbus a Singapura',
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
