import db from '@/lib/db';

export async function POST(req) {
  try {
    const { itens, total, usuario_id } = await req.json();

    const [result] = await db.query(
      'INSERT INTO pedidos (usuario_id, total, itens) VALUES (?, ?, ?)',
      [usuario_id || null, total, JSON.stringify(itens)]
    );

    return Response.json({ id: result.insertId, mensagem: 'Pedido realizado com sucesso!' }, { status: 201 });
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM pedidos ORDER BY created_at DESC');
    return Response.json(rows);
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}