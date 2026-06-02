'use client';

import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  categoria: string;
  tamanho: string;
  estoque: number;
  imagem_url: string;
};

const SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop',
    tag: 'Nova coleção',
    titulo: 'Inverno 2026',
    sub: 'Peças atemporais para o seu guarda-roupa',
    cta: 'Descobrir',
    href: '/novidades',
  },
  {
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600&auto=format&fit=crop',
    tag: 'Tendências',
    titulo: 'Look do dia',
    sub: 'Inspire-se com os nossos editoriais de moda',
    cta: 'Ver looks',
    href: '/feminino',
  },
  {
    img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1600&auto=format&fit=crop',
    tag: 'Promoções',
    titulo: 'Até 40% OFF',
    sub: 'Ofertas por tempo limitado. Aproveite!',
    cta: 'Ver ofertas',
    href: '/ofertas',
  },
];

const BENEFICIOS = [
  {
    svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
    titulo: 'Entrega rápida',
    sub: 'Receba em até 3 dias úteis',
  },
  {
    svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
    titulo: 'Pix com 5% OFF',
    sub: 'Desconto aplicado na hora',
  },
  {
    svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="2"/></svg>,
    titulo: 'Parcelamento',
    sub: 'Em até 12x sem juros',
  },
  {
    svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>,
    titulo: 'Troca fácil',
    sub: 'Prazo de 30 dias',
  },
];

const CATEGORIAS = [
  { nome: 'Feminino', href: '/feminino', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop' },
  { nome: 'Masculino', href: '/masculino', img: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=800&auto=format&fit=crop' },
  { nome: 'Novidades', href: '/novidades', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop' },
  { nome: 'Ofertas', href: '/ofertas', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800&auto=format&fit=crop' },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [busca, setBusca] = useState('');
  const [resultados, setResultados] = useState<Produto[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [usuario, setUsuario] = useState<{ nome: string } | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    const u = localStorage.getItem('usuario');
    if (u) setUsuario(JSON.parse(u));
    fetch('/api/produtos').then(r => r.json()).then(setProdutos);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSlide(s => (s + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 60); }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!busca.trim()) { setResultados([]); setBuscando(false); return; }
    setBuscando(true);
    setResultados(produtos.filter(p =>
      p.nome.toLowerCase().includes(busca.toLowerCase()) ||
      p.categoria.toLowerCase().includes(busca.toLowerCase())
    ));
  }, [busca, produtos]);

  function goSlide(i: number) {
    clearInterval(intervalRef.current);
    setSlide(i);
    intervalRef.current = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000);
  }

  function logout() { localStorage.removeItem('usuario'); setUsuario(null); }

  return (
    <div style={{ background: '#FAF6F3', minHeight: '100vh', fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>

      {/* BANNER TOPO */}
      <div style={{ background: '#1a1a1a', color: '#fff', textAlign: 'center', padding: '9px', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
        Frete grátis acima de R$ 299 &nbsp;·&nbsp; Pix com 5% OFF &nbsp;·&nbsp; Parcele em até 12x sem juros
      </div>

      {/* HEADER — transparente no topo, bege ao rolar */}
      <header style={{
        position: 'fixed',
        top: '34px', // altura da faixa preta
        left: 0, right: 0,
        zIndex: 100,
        padding: '0 3rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '68px',
        background: scrolled ? '#FAF6F3' : 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : 'none',
        transition: 'background 0.4s ease, border-bottom 0.4s ease',
      }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <h1 style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '0.14em', color: scrolled ? '#1a1a1a' : '#fff', margin: 0, transition: 'color 0.4s ease' }}>
            COTTON <span style={{ color: scrolled ? '#C8724A' : '#E8A87C' }}>&</span> CO.
          </h1>
        </Link>

        <nav style={{ display: 'flex', gap: '2.5rem' }}>
          {[
            { label: 'NEW IN', href: '/novidades' },
            { label: 'Feminino', href: '/feminino' },
            { label: 'Masculino', href: '/masculino' },
            { label: 'Ofertas', href: '/ofertas' },
          ].map(n => (
            <Link key={n.href} href={n.href} style={{
              fontSize: '12px', fontWeight: '600', letterSpacing: '0.1em',
              color: scrolled ? '#1a1a1a' : '#fff',
              textDecoration: 'none', textTransform: 'uppercase',
              transition: 'color 0.4s ease',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = '#C8724A')}
              onMouseLeave={e => (e.currentTarget.style.color = scrolled ? '#1a1a1a' : '#fff')}
            >{n.label}</Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          {/* BUSCA */}
          <div style={{ position: 'relative' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: scrolled ? '#fff' : 'rgba(255,255,255,0.15)',
              border: scrolled ? '1px solid #e2dbd3' : '1px solid rgba(255,255,255,0.3)',
              borderRadius: '24px', padding: '7px 16px',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.4s ease',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={scrolled ? '#999' : 'rgba(255,255,255,0.8)'} strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                value={busca}
                onChange={e => setBusca(e.target.value)}
                placeholder="Buscar..."
                style={{
                  border: 'none', outline: 'none', fontSize: '12px',
                  background: 'transparent', width: '120px',
                  color: scrolled ? '#1a1a1a' : '#fff',
                }}
              />
              {busca && (
                <button onClick={() => setBusca('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? '#999' : 'rgba(255,255,255,0.7)', fontSize: '16px', lineHeight: 1, padding: 0 }}>×</button>
              )}
            </div>
            {buscando && (
              <div style={{ position: 'absolute', top: '46px', right: 0, width: '300px', background: '#fff', borderRadius: '12px', boxShadow: '0 16px 48px rgba(0,0,0,0.12)', zIndex: 200, maxHeight: '340px', overflowY: 'auto' }}>
                {resultados.length === 0
                  ? <p style={{ padding: '1rem', color: '#aaa', fontSize: '13px', textAlign: 'center' }}>Nenhum produto encontrado.</p>
                  : resultados.map(p => (
                    <a key={p.id} href={`/produto/${p.id}`} onClick={() => setBusca('')}
                      style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', textDecoration: 'none', borderBottom: '1px solid #faf6f3' }}>
                      <div style={{ width: '46px', height: '46px', borderRadius: '8px', background: '#f5f0ea', overflow: 'hidden', flexShrink: 0 }}>
                        {p.imagem_url && <img src={p.imagem_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={p.nome} />}
                      </div>
                      <div>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#1a1a1a' }}>{p.nome}</p>
                        <p style={{ margin: 0, fontSize: '11px', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{p.categoria}</p>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: '#C8724A' }}>R$ {parseFloat(p.preco).toFixed(2).replace('.', ',')}</p>
                      </div>
                    </a>
                  ))
                }
              </div>
            )}
          </div>

          {usuario ? (
            <>
              <span style={{ fontSize: '12px', color: scrolled ? '#555' : 'rgba(255,255,255,0.85)', fontWeight: '500', transition: 'color 0.4s' }}>
                Olá, {usuario.nome.split(' ')[0]}
              </span>
              <button onClick={logout} style={{
                background: scrolled ? 'none' : 'rgba(255,255,255,0.15)',
                border: scrolled ? '1px solid #ddd' : '1px solid rgba(255,255,255,0.3)',
                borderRadius: '20px', padding: '6px 14px', fontSize: '11px',
                cursor: 'pointer', color: scrolled ? '#555' : '#fff',
                transition: 'all 0.4s',
              }}>Sair</button>
            </>
          ) : (
            <Link href="/login" style={{
              fontSize: '12px', fontWeight: '600',
              color: scrolled ? '#1a1a1a' : '#fff',
              textDecoration: 'none', transition: 'color 0.4s',
            }}>Entrar</Link>
          )}

          <Link href="/carrinho" style={{
            textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
            width: '36px', height: '36px', borderRadius: '50%',
            background: scrolled ? '#1a1a1a' : 'rgba(255,255,255,0.15)',
            border: scrolled ? 'none' : '1px solid rgba(255,255,255,0.3)',
            backdropFilter: 'blur(8px)',
            transition: 'all 0.4s',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </Link>
        </div>
      </header>

      {/* HERO CARROSSEL */}
      <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
        {SLIDES.map((sl, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            opacity: i === slide ? 1 : 0,
            transition: 'opacity 1.2s ease',
            pointerEvents: i === slide ? 'auto' : 'none',
          }}>
            <img src={sl.img} alt={sl.titulo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)' }} />
            <div style={{ position: 'absolute', bottom: '14%', left: '6%', color: '#fff' }}>
              <span style={{ fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', fontWeight: '500', opacity: 0.75 }}>{sl.tag}</span>
              <h2 style={{ fontSize: 'clamp(42px, 6vw, 76px)', fontWeight: '900', lineHeight: 1.0, margin: '10px 0 16px', letterSpacing: '-0.03em' }}>{sl.titulo}</h2>
              <p style={{ fontSize: '15px', opacity: 0.8, marginBottom: '32px', maxWidth: '380px', lineHeight: 1.6 }}>{sl.sub}</p>
              <Link href={sl.href} style={{
                background: '#fff', color: '#1a1a1a',
                padding: '15px 42px', fontWeight: '700', fontSize: '12px',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                textDecoration: 'none', display: 'inline-block',
              }}>{sl.cta}</Link>
            </div>
          </div>
        ))}

        <button onClick={() => goSlide((slide - 1 + SLIDES.length) % SLIDES.length)} style={{
          position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
          color: '#fff', width: '44px', height: '44px', borderRadius: '50%',
          cursor: 'pointer', fontSize: '22px', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>‹</button>
        <button onClick={() => goSlide((slide + 1) % SLIDES.length)} style={{
          position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
          color: '#fff', width: '44px', height: '44px', borderRadius: '50%',
          cursor: 'pointer', fontSize: '22px', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>›</button>

        <div style={{ position: 'absolute', bottom: '32px', left: '6%', display: 'flex', gap: '8px', alignItems: 'center' }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => goSlide(i)} style={{
              width: i === slide ? '32px' : '8px', height: '3px',
              border: 'none', cursor: 'pointer', padding: 0,
              background: i === slide ? '#fff' : 'rgba(255,255,255,0.4)',
              transition: 'all 0.35s ease',
            }} />
          ))}
        </div>
      </section>

      {/* FAIXA BENEFÍCIOS */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0ebe4' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)' }}>
          {BENEFICIOS.map((b, i) => (
            <div key={i} style={{
              padding: '22px 28px', display: 'flex', alignItems: 'center', gap: '14px',
              borderRight: i < 3 ? '1px solid #f0ebe4' : 'none',
            }}>
              <div style={{ color: '#C8724A', flexShrink: 0 }}>{b.svg}</div>
              <div>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: '#1a1a1a' }}>{b.titulo}</p>
                <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#aaa' }}>{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIAS */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '3.5rem 2rem 1.5rem' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#1a1a1a', margin: '0 0 1.5rem' }}>Categorias</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }}>
          {CATEGORIAS.map(cat => (
            <Link key={cat.nome} href={cat.href} style={{ textDecoration: 'none', display: 'block', position: 'relative', borderRadius: '6px', overflow: 'hidden', aspectRatio: '3/4' }}>
              <img src={cat.img} alt={cat.nome} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease', display: 'block' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
              <span style={{ position: 'absolute', bottom: '16px', left: '16px', color: '#fff', fontSize: '14px', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{cat.nome}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* LANÇAMENTOS */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
          <div>
            <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8724A', fontWeight: '700', margin: '0 0 4px' }}>Acabou de chegar</p>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#1a1a1a', margin: 0 }}>Lançamentos</h2>
          </div>
          <Link href="/novidades" style={{ fontSize: '11px', fontWeight: '700', color: '#1a1a1a', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase', borderBottom: '1.5px solid #1a1a1a', paddingBottom: '2px' }}>
            Ver todos →
          </Link>
        </div>
        {produtos.length === 0 ? (
          <p style={{ color: '#bbb', fontSize: '14px' }}>Nenhum produto ainda. <Link href="/admin" style={{ color: '#C8724A' }}>Cadastrar no admin →</Link></p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.25rem' }}>
            {produtos.slice(0, 4).map(p => (
              <Link key={p.id} href={`/produto/${p.id}`} style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{ position: 'relative', borderRadius: '6px', overflow: 'hidden', aspectRatio: '3/4', background: '#f0ebe4', marginBottom: '12px' }}>
                  {p.imagem_url
                    ? <img src={p.imagem_url} alt={p.nome} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                      />
                    : <div style={{ width: '100%', height: '100%' }} />
                  }
                  <span style={{ position: 'absolute', top: '10px', left: '10px', background: '#1a1a1a', color: '#fff', fontSize: '10px', fontWeight: '700', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 10px' }}>Novo</span>
                </div>
                <p style={{ fontSize: '11px', color: '#C8724A', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 3px' }}>{p.categoria}</p>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#1a1a1a', margin: '0 0 5px' }}>{p.nome}</p>
                <p style={{ fontSize: '15px', fontWeight: '800', color: '#1a1a1a', margin: 0 }}>R$ {parseFloat(p.preco).toFixed(2).replace('.', ',')}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* BANNER EDITORIAL */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem 4rem' }}>
        <div style={{ position: 'relative', overflow: 'hidden', height: '400px' }}>
          <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop" alt="Editorial" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)' }} />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center', color: '#fff' }}>
            <p style={{ fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', margin: '0 0 12px', opacity: 0.75 }}>Editorial</p>
            <h2 style={{ fontSize: '42px', fontWeight: '900', margin: '0 0 24px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>O estilo é seu</h2>
            <Link href="/novidades" style={{ background: '#fff', color: '#1a1a1a', padding: '14px 38px', fontWeight: '700', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none', display: 'inline-block' }}>
              Ver coleção
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#111', color: '#fff', padding: '3.5rem 3rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '2.5rem', paddingBottom: '2.5rem', borderBottom: '1px solid #222' }}>
          <div>
            <h2 style={{ fontSize: '17px', fontWeight: '800', letterSpacing: '0.14em', margin: '0 0 14px' }}>
              COTTON <span style={{ color: '#C8724A' }}>&</span> CO.
            </h2>
            <p style={{ fontSize: '13px', color: '#777', lineHeight: 1.8, maxWidth: '240px', margin: 0 }}>
              Moda atemporal para todos os estilos. Qualidade, conforto e identidade em cada peça.
            </p>
          </div>
          {[
            { titulo: 'Loja', links: ['Feminino', 'Masculino', 'Novidades', 'Ofertas'] },
            { titulo: 'Ajuda', links: ['Minha conta', 'Pedidos', 'Trocas', 'Contato'] },
            { titulo: 'Empresa', links: ['Sobre nós', 'Lojas', 'Trabalhe conosco', 'Privacidade'] },
          ].map(col => (
            <div key={col.titulo}>
              <h3 style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '18px', color: '#555', margin: '0 0 18px' }}>{col.titulo}</h3>
              {col.links.map(l => (
                <p key={l} style={{ fontSize: '13px', color: '#888', margin: '0 0 10px', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#888')}
                >{l}</p>
              ))}
            </div>
          ))}
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '12px', color: '#444', margin: 0 }}>© 2026 Cotton & Co. Todos os direitos reservados.</p>
          <p style={{ fontSize: '12px', color: '#444', margin: 0 }}>Next.js · MySQL</p>
        </div>
      </footer>
    </div>
  );
}