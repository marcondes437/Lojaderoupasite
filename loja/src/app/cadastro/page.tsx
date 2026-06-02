'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CadastroPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nome: '', email: '', senha: '', confirmar: '' });
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');

    if (form.senha !== form.confirmar) {
      setErro('As senhas não coincidem!');
      return;
    }

    setLoading(true);
    const res = await fetch('/api/cadastro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: form.nome, email: form.email, senha: form.senha }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setErro(data.erro || 'Erro ao cadastrar');
      return;
    }

    alert('Conta criada com sucesso!');
    router.push('/login');
  }

  return (
    <div className="min-h-screen bg-zinc-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl">
        <h1 className="text-4xl font-black text-center">Criar Conta</h1>

        {erro && <p className="mt-4 text-red-500 text-center">{erro}</p>}

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            placeholder="Nome"
            className="w-full border rounded-xl p-3"
            value={form.nome}
            onChange={e => setForm({ ...form, nome: e.target.value })}
            required
          />
          <input
            placeholder="Email"
            type="email"
            className="w-full border rounded-xl p-3"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Senha"
            className="w-full border rounded-xl p-3"
            value={form.senha}
            onChange={e => setForm({ ...form, senha: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Confirmar Senha"
            className="w-full border rounded-xl p-3"
            value={form.confirmar}
            onChange={e => setForm({ ...form, confirmar: e.target.value })}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-bold disabled:opacity-50"
          >
            {loading ? 'Criando...' : 'Criar Conta'}
          </button>
        </form>
      </div>
    </div>
  );
}