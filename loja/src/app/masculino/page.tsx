'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  categoria: string;
  imagem_url: string;
};

export default function Masculino() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  useEffect(() => {
    fetch('/api/produtos')
      .then(r => r.json())
      .then(data => {
        setProdutos(
          data.filter(
            (p: Produto) =>
              p.categoria.toLowerCase() === 'masculino'
          )
        );
      });
  }, []);

  return (
    <main style={{ background: '#FAF6F3', minHeight: '100vh' }}>
      <section
        style={{
          height: '350px',
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1600')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h1 style={{ color: '#fff', fontSize: '4rem' }}>
          Masculino
        </h1>
      </section>

      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '3rem 2rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit,minmax(250px,1fr))',
            gap: '1.5rem',
          }}
        >
          {produtos.map(produto => (
            <Link
              key={produto.id}
              href={`/produto/${produto.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div
                style={{
                  background: '#fff',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={produto.imagem_url}
                  alt={produto.nome}
                  style={{
                    width: '100%',
                    height: '350px',
                    objectFit: 'cover',
                  }}
                />

                <div style={{ padding: '1rem' }}>
                  <h3 style={{ color: '#111' }}>
                    {produto.nome}
                  </h3>

                  <p style={{ color: '#C8724A' }}>
                    R$ {Number(produto.preco).toFixed(2)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}