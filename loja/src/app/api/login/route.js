import db from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const { email, senha } = await req.json();

    const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    if (rows.length === 0) {
      return Response.json({ erro: 'Email ou senha inválidos' }, { status: 401 });
    }

    const usuario = rows[0];
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);
    if (!senhaCorreta) {
      return Response.json({ erro: 'Email ou senha inválidos' }, { status: 401 });
    }

    return Response.json({ id: usuario.id, nome: usuario.nome, email: usuario.email });
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}