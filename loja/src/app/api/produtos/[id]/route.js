import db from '@/lib/db';

export async function DELETE(req, { params }) {
  try {
    const { id } = params;
    await db.query('DELETE FROM produtos WHERE id = ?', [id]);
    return Response.json({ mensagem: 'Produto deletado!' });
  } catch (error) {
    return Response.json({ erro: error.message }, { status: 500 });
  }
}