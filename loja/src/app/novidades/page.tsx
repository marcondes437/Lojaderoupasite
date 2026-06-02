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
  created_at: string;
};

export default function NovidadesPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/produtos')
      .then(res => res.json())
      .then(data => {
        // Ordena pelos mais recentes
        const ordenados = data.sort((a: Produto, b: Produto) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setProdutos(ordenados);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-black mb-10">Novidades</h1>
      {loading && <p className="text-zinc-400">Carregando...</p>}
      {!loading && produtos.length === 0 && (
        <p className="text-zinc-400">Nenhum produto cadastrado ainda.</p>
      )}
      <div className="grid gap-8 md:grid-cols-2">
        {produtos.map(produto => (
          <a key={produto.id} href={`/produto/${produto.id}`}
            className="overflow-hidden rounded-3xl border border-zinc-200 hover:shadow-lg transition">
            {produto.imagem_url && (
              <img src={produto.imagem_url} alt={produto.nome} className="h-80 w-full object-cover" />
            )}
            <div className="p-6">
              <span className="text-sm text-zinc-500">
                {new Date(produto.created_at).toLocaleDateString('pt-BR')}
              </span>
              <h2 className="text-2xl font-bold mt-2">{produto.nome}</h2>
              <p className="text-zinc-500 mt-1">{produto.descricao}</p>
              <p className="text-3xl font-black mt-4">
                R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}
              </p>
              <span className="inline-block mt-2 rounded-full bg-black text-white px-3 py-1 text-sm">
                Novo
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}