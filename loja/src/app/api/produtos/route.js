import db from '@/lib/db';

export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM produtos');
    return Response.json(rows);
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { nome, descricao, preco, categoria, tamanho, estoque, imagem_url } = await req.json();
    const [result] = await db.query(
      'INSERT INTO produtos (nome, descricao, preco, categoria, tamanho, estoque, imagem_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [nome, descricao, preco, categoria, tamanho, estoque, imagem_url]
    );
    return Response.json({ id: result.insertId, mensagem: 'Produto criado!' }, { status: 201 });
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}