'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', senha: '' });
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro('');
    setLoading(true);

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setErro(data.erro || 'Erro ao fazer login');
      return;
    }

    // Salva o usuário no localStorage
    localStorage.setItem('usuario', JSON.stringify(data));
    router.push('/');
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <h1 className="text-4xl font-black text-center">NEXTSTORE</h1>

        <p className="text-center text-zinc-500 mt-2">Faça login na sua conta</p>

        {erro && <p className="mt-4 text-red-500 text-center">{erro}</p>}

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="Email"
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
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-xl font-bold disabled:opacity-50"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm">
          Não possui conta?
          <a href="/cadastro" className="font-bold ml-2">Cadastre-se</a>
        </p>
      </div>
    </div>
  );
}