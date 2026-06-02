'use client';

import { useState, useEffect } from 'react';

type Produto = {
  id: number;
  nome: string;
  preco: string;
  categoria: string;
  tamanho: string;
  estoque: number;
};

type Pedido = {
  id: number;
  usuario_id: number | null;
  total: string;
  status: string;
  itens: string;
  created_at: string;
};

const SENHA_ADMIN = 'Ce124@321';

export default function AdminPage() {
  const [autenticado, setAutenticado] = useState(false);
  const [senha, setSenha] = useState('');
  const [erroSenha, setErroSenha] = useState('');
  const [aba, setAba] = useState<'produtos' | 'pedidos' | 'cadastrar'>('pedidos');
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [form, setForm] = useState({
    nome: '', descricao: '', preco: '', categoria: '', tamanho: '', estoque: '', imagem_url: ''
  });
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (autenticado) {
      carregarDados();
    }
  }, [autenticado]);

  async function carregarDados() {
    const [resProdutos, resPedidos] = await Promise.all([
      fetch('/api/produtos'),
      fetch('/api/pedidos'),
    ]);
    setProdutos(await resProdutos.json());
    setPedidos(await resPedidos.json());
  }

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (senha === SENHA_ADMIN) {
      setAutenticado(true);
    } else {
      setErroSenha('Senha incorreta!');
    }
  }

  async function deletarProduto(id: number) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) return;
    await fetch(`/api/produtos/${id}`, { method: 'DELETE' });
    setProdutos(produtos.filter(p => p.id !== id));
  }

  async function cadastrarProduto(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setMensagem('');
    setLoading(true);

    const res = await fetch('/api/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        preco: parseFloat(form.preco),
        estoque: parseInt(form.estoque),
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setErro(data.erro || 'Erro ao cadastrar');
      return;
    }

    setMensagem('Produto cadastrado!');
    setForm({ nome: '', descricao: '', preco: '', categoria: '', tamanho: '', estoque: '', imagem_url: '' });
    carregarDados();
  }

  if (!autenticado) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
        <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl">
          <h1 className="text-3xl font-black text-center mb-6">🔐 Admin</h1>
          {erroSenha && <p className="text-red-500 text-center mb-4">{erroSenha}</p>}
          <form onSubmit={login} className="space-y-4">
            <input type="password" placeholder="Senha do admin"
              className="w-full border rounded-xl p-3"
              value={senha} onChange={e => setSenha(e.target.value)} required />
            <button type="submit"
              className="w-full bg-black text-white py-3 rounded-xl font-bold">
              Entrar
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-100">
      <div className="bg-black text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-black">Painel Admin</h1>
        <button onClick={() => setAutenticado(false)}
          className="text-sm text-zinc-400 hover:text-white">Sair</button>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-4 mb-8">
          {(['pedidos', 'produtos', 'cadastrar'] as const).map(a => (
            <button key={a} onClick={() => setAba(a)}
              className={`px-6 py-2 rounded-xl font-bold capitalize transition ${aba === a ? 'bg-black text-white' : 'bg-white border'}`}>
              {a === 'cadastrar' ? '+ Cadastrar Produto' : a.charAt(0).toUpperCase() + a.slice(1)}
            </button>
          ))}
        </div>

        {/* PEDIDOS */}
        {aba === 'pedidos' && (
          <div>
            <h2 className="text-2xl font-black mb-6">Pedidos ({pedidos.length})</h2>
            {pedidos.length === 0 && <p className="text-zinc-400">Nenhum pedido ainda.</p>}
            <div className="space-y-4">
              {pedidos.map(pedido => {
                const itens = typeof pedido.itens === 'string' ? JSON.parse(pedido.itens) : pedido.itens;
                return (
                  <div key={pedido.id} className="bg-white rounded-3xl p-6 shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-black text-lg">Pedido #{pedido.id}</h3>
                        <p className="text-zinc-500 text-sm">
                          {new Date(pedido.created_at).toLocaleDateString('pt-BR')} às{' '}
                          {new Date(pedido.created_at).toLocaleTimeString('pt-BR')}
                        </p>
                        <p className="text-sm mt-1">
                          Usuário: {pedido.usuario_id ? `#${pedido.usuario_id}` : 'Não identificado'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black">
                          R$ {parseFloat(pedido.total).toFixed(2).replace('.', ',')}
                        </p>
                        <span className="inline-block mt-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                          {pedido.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4 border-t pt-4">
                      <p className="text-sm font-bold text-zinc-500 mb-2">Itens:</p>
                      <div className="space-y-1">
                        {itens.map((item: any, i: number) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span>{item.nome} x{item.quantidade} — Tam: {item.tamanho}</span>
                            <span className="font-bold">R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PRODUTOS */}
        {aba === 'produtos' && (
          <div>
            <h2 className="text-2xl font-black mb-6">Produtos ({produtos.length})</h2>
            {produtos.length === 0 && <p className="text-zinc-400">Nenhum produto ainda.</p>}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {produtos.map(produto => (
                <div key={produto.id} className="bg-white rounded-3xl p-6 shadow-sm">
                  <h3 className="font-black text-lg">{produto.nome}</h3>
                  <p className="text-zinc-500 text-sm mt-1">Categoria: {produto.categoria}</p>
                  <p className="text-zinc-500 text-sm">Tamanho: {produto.tamanho}</p>
                  <p className="text-zinc-500 text-sm">Estoque: {produto.estoque}</p>
                  <p className="font-black mt-2">R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}</p>
                  <button onClick={() => deletarProduto(produto.id)}
                    className="mt-4 w-full bg-red-500 text-white py-2 rounded-xl font-bold text-sm">
                    Deletar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CADASTRAR */}
        {aba === 'cadastrar' && (
          <div className="max-w-xl">
            <h2 className="text-2xl font-black mb-6">Cadastrar Produto</h2>
            {mensagem && <p className="text-green-600 mb-4">{mensagem}</p>}
            {erro && <p className="text-red-500 mb-4">{erro}</p>}
            <form onSubmit={cadastrarProduto} className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
              <input placeholder="Nome do produto" required className="w-full border rounded-xl p-3"
                value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })} />
              <textarea placeholder="Descrição" className="w-full border rounded-xl p-3 h-24"
                value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} />
              <input placeholder="Preço (ex: 99.90)" type="number" step="0.01" required className="w-full border rounded-xl p-3"
                value={form.preco} onChange={e => setForm({ ...form, preco: e.target.value })} />
              <select required className="w-full border rounded-xl p-3"
                value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })}>
                <option value="">Selecione a categoria</option>
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
                <option value="unissex">Unissex</option>
              </select>
              <select className="w-full border rounded-xl p-3"
                value={form.tamanho} onChange={e => setForm({ ...form, tamanho: e.target.value })}>
                <option value="">Selecione o tamanho</option>
                <option value="PP">PP</option>
                <option value="P">P</option>
                <option value="M">M</option>
                <option value="G">G</option>
                <option value="GG">GG</option>
              </select>
              <input placeholder="Estoque" type="number" required className="w-full border rounded-xl p-3"
                value={form.estoque} onChange={e => setForm({ ...form, estoque: e.target.value })} />
              <input placeholder="URL da imagem" className="w-full border rounded-xl p-3"
                value={form.imagem_url} onChange={e => setForm({ ...form, imagem_url: e.target.value })} />
              <button type="submit" disabled={loading}
                className="w-full bg-black text-white py-3 rounded-xl font-bold disabled:opacity-50">
                {loading ? 'Cadastrando...' : 'Cadastrar Produto'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}