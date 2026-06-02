'use client';

import { useEffect, useState } from 'react';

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

export default function OfertasPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/produtos')
      .then(res => res.json())
      .then(data => {
        setProdutos(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <section className="bg-black text-white py-16 px-6">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-block rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            Tempo limitado
          </span>
          <h1 className="mt-4 text-5xl md:text-6xl font-black">Ofertas 🔥</h1>
          <p className="mt-4 text-zinc-400 max-w-lg mx-auto">Promoções por tempo limitado com até 40% de desconto.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-black mb-8">Produtos em promoção</h2>
        {loading && <p className="text-zinc-400">Carregando...</p>}
        {!loading && produtos.length === 0 && (
          <p className="text-zinc-400">Nenhum produto cadastrado ainda.</p>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map(produto => (
            <a key={produto.id} href={`/produto/${produto.id}`}
              className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white transition hover:-translate-y-2 hover:shadow-2xl">
              {produto.imagem_url && (
                <img src={produto.imagem_url} alt={produto.nome} className="h-64 w-full object-cover" />
              )}
              <div className="p-5">
                <h3 className="font-bold text-lg">{produto.nome}</h3>
                <p className="text-zinc-500 text-sm mt-1">{produto.descricao}</p>
                <p className="text-xl font-black mt-3">R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}</p>
                <p className="text-xs text-zinc-400 mt-1">Tamanho: {produto.tamanho}</p>
                <button className="mt-4 w-full rounded-xl bg-black py-2.5 text-sm font-bold text-white">
                  Comprar agora
                </button>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}