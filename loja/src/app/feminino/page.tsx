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

export default function FemininoPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/produtos')
      .then(res => res.json())
      .then(data => {
        setProdutos(data.filter((p: Produto) => p.categoria === 'feminino'));
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <section className="relative py-20 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #fff1f2 100%)' }}>
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-pink-400">Nova coleção</span>
            <h1 className="mt-4 text-5xl md:text-6xl font-black leading-tight text-zinc-900">Feminino</h1>
            <p className="mt-6 text-zinc-500 max-w-md">Elegância contemporânea com toques de modernidade.</p>
            <button className="mt-8 rounded-2xl bg-black px-7 py-3 font-bold text-white">Explorar coleção</button>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop"
              alt="Moda feminina" className="rounded-3xl h-80 w-full object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-black mb-8">Produtos</h2>
        {loading && <p className="text-zinc-400">Carregando produtos...</p>}
        {!loading && produtos.length === 0 && (
          <p className="text-zinc-400">Nenhum produto feminino cadastrado ainda.</p>
        )}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {produtos.map(produto => (
            <a key={produto.id} href={`/produto/${produto.id}`}
              className="rounded-3xl border p-4 hover:shadow-lg transition cursor-pointer">
              {produto.imagem_url && (
                <img src={produto.imagem_url} alt={produto.nome}
                  className="w-full h-48 object-cover rounded-2xl mb-4" />
              )}
              <h3 className="font-bold text-lg">{produto.nome}</h3>
              <p className="text-zinc-500 text-sm mt-1">{produto.descricao}</p>
              <p className="font-black mt-2">R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}</p>
              <p className="text-xs text-zinc-400 mt-1">Tamanho: {produto.tamanho} | Estoque: {produto.estoque}</p>
              <button className="mt-4 w-full bg-black text-white py-2 rounded-xl font-bold text-sm">Ver produto</button>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}