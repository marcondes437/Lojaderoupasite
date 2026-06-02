'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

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

export default function ProdutoPage() {
  const { id } = useParams();
  const router = useRouter();
  const [produto, setProduto] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);
  const [adicionado, setAdicionado] = useState(false);

  useEffect(() => {
    fetch('/api/produtos')
      .then(res => res.json())
      .then(data => {
        const encontrado = data.find((p: Produto) => p.id === Number(id));
        setProduto(encontrado || null);
        setLoading(false);
      });
  }, [id]);

  function adicionarCarrinho() {
    if (!produto) return;

    const salvo = localStorage.getItem('carrinho');
    const carrinho = salvo ? JSON.parse(salvo) : [];

    const existe = carrinho.find((i: any) => i.id === produto.id);
    if (existe) {
      existe.quantidade += 1;
    } else {
      carrinho.push({
        id: produto.id,
        nome: produto.nome,
        preco: parseFloat(produto.preco),
        imagem_url: produto.imagem_url,
        tamanho: produto.tamanho,
        quantidade: 1,
      });
    }

    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 2000);
  }

  if (loading) return <div className="p-20 text-center">Carregando...</div>;
  if (!produto) return <div className="p-20 text-center">Produto não encontrado.</div>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <button onClick={() => router.back()}
        className="mb-8 text-sm font-bold text-zinc-500 hover:text-black">
        ← Voltar
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          {produto.imagem_url ? (
            <img src={produto.imagem_url} alt={produto.nome}
              className="w-full h-96 object-cover rounded-3xl" />
          ) : (
            <div className="w-full h-96 bg-zinc-100 rounded-3xl flex items-center justify-center">
              <span className="text-zinc-400">Sem imagem</span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
            {produto.categoria}
          </span>
          <h1 className="text-4xl font-black mt-2">{produto.nome}</h1>
          <p className="text-zinc-500 mt-4">{produto.descricao}</p>
          <p className="text-3xl font-black mt-6">
            R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}
          </p>
          <p className="text-sm text-zinc-400 mt-2">
            Tamanho: {produto.tamanho} | Estoque: {produto.estoque} unidades
          </p>

          <button onClick={adicionarCarrinho}
            className="mt-8 bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-zinc-800 transition">
            {adicionado ? '✓ Adicionado ao carrinho!' : 'Adicionar ao carrinho'}
          </button>

          <button onClick={() => router.push('/carrinho')}
            className="mt-3 border py-4 rounded-2xl font-bold text-lg hover:bg-zinc-50 transition">
            Ver carrinho
          </button>
        </div>
      </div>
    </div>
  );
}