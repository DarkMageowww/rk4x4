import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

type View = 'home' | 'table' | 'deck'
type TileKind = 'land' | 'water'

type Tile = {
  label: string
  kind: TileKind
}

type Card = {
  name: string
  type: string
  symbol: string
  description: string
  attack: number
  defense: number
  accent: string
  level: string
}

type Player = {
  name: string
  initials: string
  color: string
  health: number
  energy: number
}

const cards: Card[] = [
  {
    name: 'Dragão Ancestral',
    type: '[Dragão/Efeito]',
    symbol: '龍',
    description: 'Invoca-se por invocação especial. Quando invocado: rola 1 dado e recebe recompensa.',
    attack: 3000,
    defense: 2500,
    accent: 'card-red',
    level: 'G',
  },
  {
    name: 'Ronin Sem Mestre',
    type: '[Guerreiro/Efeito]',
    symbol: '侍',
    description: 'Se este card for invocado: rola 1 dado. Se o resultado for 5 ou 6, compre 1 carta.',
    attack: 1900,
    defense: 1200,
    accent: 'card-crimson',
    level: 'G',
  },
  {
    name: 'Kunoichi Sombra',
    type: '[Ladina/Efeito]',
    symbol: '忍',
    description: 'Ignora a primeira carta de perigo revelada nesta rodada.',
    attack: 1700,
    defense: 800,
    accent: 'card-violet',
    level: 'L',
  },
  {
    name: 'Daimyō do Norte',
    type: '[Guerreiro/Efeito]',
    symbol: '将',
    description: 'Protege um aliado adjacente e aumenta sua defesa durante a rodada.',
    attack: 2200,
    defense: 1800,
    accent: 'card-gold',
    level: 'G',
  },
]

const tiles: Tile[] = [
  { label: 'PANTHALASSA', kind: 'water' },
  { label: 'LAURENTIA', kind: 'land' },
  { label: 'AVALÔNIA', kind: 'land' },
  { label: 'BÁLTICA', kind: 'land' },
  { label: 'PANTHALASSA', kind: 'water' },
  { label: 'LAURÁSIA', kind: 'land' },
  { label: 'SIBÉRIA', kind: 'land' },
  { label: 'MAR DE TÉTIS', kind: 'water' },
  { label: 'GONDWANA', kind: 'land' },
  { label: 'GONDWANA', kind: 'land' },
  { label: 'ÁFRICA', kind: 'land' },
  { label: 'MAR DE TÉTIS', kind: 'water' },
  { label: 'PANTHALASSA', kind: 'water' },
  { label: 'EUROPA', kind: 'land' },
  { label: 'ÍNDIA', kind: 'land' },
  { label: 'AUSTRÁLIA', kind: 'land' },
]

const players: Player[] = [
  { name: 'Você', initials: 'VC', color: 'coral', health: 78, energy: 42 },
  { name: 'Lia', initials: 'LI', color: 'blue', health: 92, energy: 68 },
  { name: 'Caio', initials: 'CA', color: 'green', health: 64, energy: 35 },
]

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15" /><path d="M15 6v15" /></>,
    cards: <><rect x="6" y="3" width="12" height="17" rx="2" /><path d="m9 7 3-2 3 2" /><path d="M9 16h6" /><path d="M4 7v13a2 2 0 0 0 2 2h9" /></>,
    dice: <><rect x="4" y="4" width="16" height="16" rx="3" /><circle cx="8.5" cy="8.5" r=".8" fill="currentColor" /><circle cx="15.5" cy="15.5" r=".8" fill="currentColor" /><circle cx="15.5" cy="8.5" r=".8" fill="currentColor" /><circle cx="8.5" cy="15.5" r=".8" fill="currentColor" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    settings: <><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 1.7-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.02 1.56v.09h-2.4v-.09a1.7 1.7 0 0 0-1.02-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.7-1.7.06-.06A1.7 1.7 0 0 0 8.5 15a1.7 1.7 0 0 0-1.56-1.02h-.09v-2.4h.09A1.7 1.7 0 0 0 8.5 10a1.7 1.7 0 0 0-.34-1.88L8.1 8.06l1.7-1.7.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1.02-1.56v-.09h2.4v.09a1.7 1.7 0 0 0 1.02 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.7 1.7-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.56 1.02h.09V13h-.09A1.7 1.7 0 0 0 19.4 15Z" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  }
  return <svg {...common} aria-hidden="true">{paths[name]}</svg>
}

function Logo() {
  return <div className="brand-mark"><span className="brand-dot" />MESA</div>
}

function Header({ view, onNavigate }: { view: View; onNavigate: (next: View) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <header className="site-header">
    <button className="logo-button" onClick={() => onNavigate('home')} aria-label="Voltar ao início"><Logo /></button>
    <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
      <button className={view === 'home' ? 'active' : ''} onClick={() => { onNavigate('home'); setMenuOpen(false) }}><Icon name="home" size={17} /> Início</button>
      <button className={view === 'table' ? 'active' : ''} onClick={() => { onNavigate('table'); setMenuOpen(false) }}><Icon name="map" size={17} /> Mesa</button>
      <button className={view === 'deck' ? 'active' : ''} onClick={() => { onNavigate('deck'); setMenuOpen(false) }}><Icon name="cards" size={17} /> Baralho</button>
    </nav>
    <div className="header-actions"><span className="connection"><span className="status-dot" /> Sessão ativa</span><button className="profile-button">VC</button><button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="Abrir menu"><Icon name={menuOpen ? 'close' : 'menu'} /></button></div>
  </header>
}

function CardPreview({ card, compact = false }: { card: Card; compact?: boolean }) {
  return <article className={`game-card ${card.accent} ${compact ? 'compact' : ''}`}>
    <div className="card-topline"><strong>{card.name}</strong><span className="card-stars">★★★★</span></div>
    <div className="card-art"><span>{card.symbol}</span><b>{card.level}</b></div>
    <div className="card-type">{card.type}</div>
    <p className="card-description">{card.description}</p>
    <div className="card-stats"><span>ATK <b>{card.attack}</b></span><span>DEF <b>{card.defense}</b></span></div>
  </article>
}

function HomeView({ onNavigate }: { onNavigate: (view: View) => void }) {
  return <main className="home-view">
    <section className="hero-section">
      <div className="hero-copy"><span className="eyebrow">JOGO COOPERATIVO DE MESA</span><h1>Sentem-se<br /><em>à mesa.</em></h1><p>Uma mesa só, na mão de todo mundo. Abram juntos, marquem o tabuleiro e avancem as rodadas — cada mudança aparece na hora no celular dos outros.</p><div className="hero-actions"><button className="primary-button" onClick={() => onNavigate('table')}>Abrir a mesa <Icon name="arrow" size={17} /></button><button className="text-button" onClick={() => onNavigate('deck')}>Explorar o baralho</button></div></div>
      <div className="hero-art"><div className="floating-card back-card" /><div className="floating-card front-card"><CardPreview card={cards[0]} compact /></div><span className="art-caption">CADA JOGADOR É UMA CARTA</span></div>
    </section>
    <section className="welcome-strip"><div><span className="strip-kicker">SALA PANGEA</span><strong>Jornada cooperativa · rodada 04</strong></div><button className="secondary-button" onClick={() => onNavigate('table')}>Continuar jornada <Icon name="arrow" size={16} /></button></section>
    <section className="home-grid"><div className="map-intro"><div className="section-heading"><div><span className="eyebrow">O CENÁRIO</span><h2>O mapa — Pangea Paleozoica</h2></div><span className="era-tag">541–252 Ma</span></div><p>No fim do Paleozoico, os continentes ainda estavam colados num só bloco: Laurásia ao norte, Gondwana ao sul, cercados pelo oceano Panthalassa e pelo mar de Tétis. É esse mapa que vocês vão explorar, rodada a rodada.</p><button className="outline-button" onClick={() => onNavigate('table')}>Ver o mapa completo <Icon name="arrow" size={16} /></button></div><div className="map-preview"><img src="/mesa-mapa.png" alt="Mapa ilustrado da Pangea Paleozoica" /></div></section>
    <section className="features-row"><div className="feature-card"><div className="feature-icon"><Icon name="users" /></div><span>COOPERATIVO</span><h3>Uma ação muda o jogo de todos.</h3><p>Marquem regiões e combinem o próximo passo juntos.</p></div><div className="feature-card"><div className="feature-icon"><Icon name="dice" /></div><span>RODADAS VIVAS</span><h3>O acaso também senta à mesa.</h3><p>Rolem dados, revelem perigos e celebrem cada virada.</p></div><div className="feature-card"><div className="feature-icon"><Icon name="cards" /></div><span>SEU BARALHO</span><h3>Cada herói tem um jeito.</h3><p>Escolha cartas e monte um time que joga junto.</p></div></section>
  </main>
}

function Dice({ value, rolling }: { value: number; rolling: boolean }) {
  return <div className={`dice ${rolling ? 'rolling' : ''}`}><span>{value}</span></div>
}

function TableView() {
  const [roll, setRoll] = useState(4)
  const [rolling, setRolling] = useState(false)
  const [selectedTile, setSelectedTile] = useState(5)
  const [log, setLog] = useState<string[]>(['Lia marcou Laurásia como explorada.', 'A rodada 04 começou.', 'Caio entrou na mesa.'])
  const rollDice = () => { setRolling(true); window.setTimeout(() => { setRoll(Math.floor(Math.random() * 6) + 1); setRolling(false); setLog((items) => ['Você rolou um dado.', ...items].slice(0, 4)) }, 500) }
  return <main className="game-view"><div className="game-topbar"><div><span className="eyebrow">SALA PANGEA / 04</span><h1>A jornada continua</h1></div><div className="round-status"><span>RODADA</span><strong>04</strong><div className="round-progress"><i /></div><small>de 12</small></div></div><div className="game-layout"><section className="board-panel"><div className="board-toolbar"><span><span className="live-dot" /> Mesa compartilhada</span><button className="icon-button"><Icon name="settings" size={18} /></button></div><div className="board-stage"><div className="map-board"><img src="/mesa-mapa.png" alt="Mapa da Pangea no tabuleiro" /><div className="map-grid">{tiles.map((tile, index) => <button key={`${tile.label}-${index}`} className={`map-tile ${tile.kind} ${selectedTile === index ? 'selected' : ''}`} onClick={() => { setSelectedTile(index); setLog((items) => [`Você selecionou ${tile.label.toLowerCase()}.`, ...items].slice(0, 4)) }}><span>{tile.kind === 'water' ? '≈' : '◆'}</span>{tile.label}</button>)}</div><div className="player-token token-coral">VC</div><div className="player-token token-blue">LI</div><div className="player-token token-green">CA</div></div></div><div className="board-footer"><div className="selected-region"><span className="region-symbol">◆</span><div><span>REGIÃO SELECIONADA</span><strong>{tiles[selectedTile].label}</strong></div></div><button className="primary-button small" onClick={() => setLog((items) => ['Você explorou ' + tiles[selectedTile].label.toLowerCase() + '.', ...items].slice(0, 4))}>Explorar região <Icon name="arrow" size={15} /></button></div></section><aside className="game-sidebar"><section className="sidebar-card dice-card"><div className="sidebar-heading"><div><span className="eyebrow">SUA VEZ</span><h2>O que o dado diz?</h2></div><span className="turn-count">1/3</span></div><div className="dice-area"><Dice value={roll} rolling={rolling} /><button className="primary-button" onClick={rollDice}>{rolling ? 'Rolando...' : 'Rolar o dado'} <Icon name="dice" size={16} /></button></div></section><section className="sidebar-card players-card"><div className="sidebar-heading"><div><span className="eyebrow">NA MESA</span><h2>Companheiros</h2></div><span className="player-count">3/4</span></div><div className="player-list">{players.map((player) => <div className="player-row" key={player.name}><span className={`avatar ${player.color}`}>{player.initials}</span><div className="player-info"><strong>{player.name}</strong><div className="meter"><i className={`meter-${player.color}`} style={{ '--meter': `${player.health}%` } as CSSProperties} /></div></div><span className="player-health">{player.health}</span></div>)}</div><button className="invite-button"><Icon name="plus" size={16} /> Convidar jogador</button></section><section className="sidebar-card log-card"><div className="sidebar-heading"><div><span className="eyebrow">ATIVIDADE</span><h2>Diário da mesa</h2></div></div><div className="activity-list">{log.map((item, index) => <p key={`${item}-${index}`}><span className="activity-dot" />{item}</p>)}</div></section></aside></div></main>
}

function DeckView() {
  const [filter, setFilter] = useState('Todas')
  const filteredCards = filter === 'Todas' ? cards : cards.filter((card) => card.type.includes(filter))
  return <main className="deck-view"><div className="deck-heading"><div><span className="eyebrow">COLEÇÃO DA SALA</span><h1>Baralho dos aventureiros</h1><p>Escolha as cartas que vão acompanhar a jornada pela Pangea.</p></div><div className="deck-count"><strong>12</strong><span>cartas<br />no baralho</span></div></div><div className="deck-toolbar"><div className="filter-tabs">{['Todas', 'Guerreiro', 'Ladina', 'Dragão'].map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><button className="secondary-button"><Icon name="plus" size={16} /> Adicionar carta</button></div><div className="deck-grid">{filteredCards.map((card) => <CardPreview card={card} key={card.name} />)}</div></main>
}

function App() {
  const [view, setView] = useState<View>('home')
  return <div className="app-shell"><Header view={view} onNavigate={setView} /><div className="page-wrap">{view === 'home' && <HomeView onNavigate={setView} />}{view === 'table' && <TableView />}{view === 'deck' && <DeckView />}</div><footer className="site-footer"><Logo /><span>Jogar junto, de qualquer lugar.</span><span>© 2026 Mesa</span></footer></div>
}

createRoot(document.getElementById('root')!).render(<App />)
