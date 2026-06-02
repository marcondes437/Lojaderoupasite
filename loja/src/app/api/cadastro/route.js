import db from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const { nome, email, senha } = await req.json();

    // Verifica se email já existe
    const [existing] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (existing.length > 0) {
      return Response.json({ erro: 'Email já cadastrado' }, { status: 400 });
    }

    // Criptografa a senha
    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const [result] = await db.query(
      'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
      [nome, email, senhaCriptografada]
    );

    return Response.json({ id: result.insertId, mensagem: 'Usuário criado!' }, { status: 201 });
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}