const db = require('../config/db');

exports.buscarPorPost = async (postid) => {
  const [rows] = await db.promise().query(
    'SELECT * FROM comentarios WHERE post_id = ? ORDER BY criado_em DESC',
    [postid]
  );
  return rows;
};

exports.criar = async ({ post_id, autor, conteudo }) => {
  const [result] = await db.promise().query(
    'INSERT INTO comentarios (post_id, autor, conteudo) VALUES (?, ?, ?)',
    [post_id, autor, conteudo]
  );
  return result.insertId;
};