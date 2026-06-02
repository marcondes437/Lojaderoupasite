'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type Item = {
  id: number;
  nome: string;
  preco: number;
  imagem_url: string;
  tamanho: string;
  quantidade: number;
};

export default function CarrinhoPage() {
  const router = useRouter();
  const [carrinho, setCarrinho] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [pedidoFeito, setPedidoFeito] = useState(false);
  const [numeroPedido, setNumeroPedido] = useState<number | null>(null);

  useEffect(() => {
    const salvo = localStorage.getItem('carrinho');
    if (salvo) setCarrinho(JSON.parse(salvo));
  }, []);

  function remover(id: number) {
    const novo = carrinho.filter(item => item.id !== id);
    setCarrinho(novo);
    localStorage.setItem('carrinho', JSON.stringify(novo));
  }

  function alterarQuantidade(id: number, delta: number) {
    const novo = carrinho.map(item =>
      item.id === id
        ? { ...item, quantidade: Math.max(1, item.quantidade + delta) }
        : item
    );
    setCarrinho(novo);
    localStorage.setItem('carrinho', JSON.stringify(novo));
  }

  async function finalizarCompra() {
    setLoading(true);

    const usuario = localStorage.getItem('usuario');
    const usuarioObj = usuario ? JSON.parse(usuario) : null;

    const res = await fetch('/api/pedidos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itens: carrinho,
        total,
        usuario_id: usuarioObj?.id || null,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      alert('Erro ao finalizar pedido: ' + data.erro);
      return;
    }

    localStorage.removeItem('carrinho');
    setCarrinho([]);
    setNumeroPedido(data.id);
    setPedidoFeito(true);
  }

  const total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

  if (pedidoFeito) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-4xl font-black">Pedido #{numeroPedido} realizado!</h1>
          <p className="text-zinc-500 mt-4">Obrigado pela sua compra. Em breve entraremos em contato.</p>
          <button onClick={() => router.push('/')}
            className="mt-8 bg-black text-white px-8 py-3 rounded-xl font-bold">
            Voltar para a loja
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-black mb-10">Carrinho</h1>

      {carrinho.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-zinc-400 text-xl mb-6">Seu carrinho está vazio.</p>
          <button onClick={() => router.push('/')}
            className="bg-black text-white px-8 py-3 rounded-xl font-bold">
            Continuar comprando
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {carrinho.map(item => (
              <div key={item.id} className="border rounded-3xl p-6 flex gap-4 items-center">
                {item.imagem_url && (
                  <img src={item.imagem_url} alt={item.nome}
                    className="w-20 h-20 object-cover rounded-2xl" />
                )}
                <div className="flex-1">
                  <h2 className="font-bold text-xl">{item.nome}</h2>
                  <p className="text-zinc-500 text-sm">Tamanho: {item.tamanho}</p>
                  <p className="font-black mt-1">R$ {item.preco.toFixed(2).replace('.', ',')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => alterarQuantidade(item.id, -1)}
                    className="w-8 h-8 rounded-full border font-bold">-</button>
                  <span className="font-bold">{item.quantidade}</span>
                  <button onClick={() => alterarQuantidade(item.id, 1)}
                    className="w-8 h-8 rounded-full border font-bold">+</button>
                </div>
                <button onClick={() => remover(item.id)}
                  className="text-red-500 font-bold text-sm ml-4">Remover</button>
              </div>
            ))}
          </div>

          <div className="border rounded-3xl p-6 h-fit">
            <h2 className="text-2xl font-black">Resumo</h2>
            <div className="mt-4 space-y-2">
              {carrinho.map(item => (
                <div key={item.id} className="flex justify-between text-sm text-zinc-500">
                  <span>{item.nome} x{item.quantidade}</span>
                  <span>R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4">
              <p className="text-xl">Total:</p>
              <p className="text-4xl font-black">R$ {total.toFixed(2).replace('.', ',')}</p>
            </div>
            <button onClick={finalizarCompra} disabled={loading}
              className="w-full mt-6 bg-black text-white py-3 rounded-xl font-bold disabled:opacity-50">
              {loading ? 'Processando...' : 'Finalizar Compra'}
            </button>
            <button onClick={() => router.push('/')}
              className="w-full mt-3 border py-3 rounded-xl font-bold">
              Continuar comprando
            </button>
          </div>
        </div>
      )}
    </div>
  );
}