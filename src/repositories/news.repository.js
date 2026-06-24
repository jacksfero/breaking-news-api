const pool = require('../config/db');

exports.create = async (data) => {
  const [result] = await pool.execute(
    `
    INSERT INTO breaking_news
    (
      title,
      content,
      category_id,
      published_at
    )
    VALUES (?, ?, ?, ?)
    `,
    [
      data.title,
      data.content,
      data.categoryId,
      data.publishedAt,
    ],
  );

  return result.insertId;
};

exports.findLatestByCategory = async (
  categoryName,
  limit,
  offset,
) => {
 
  limit = Number(limit);
offset = Number(offset);

const sql = `
SELECT
  bn.id,
  bn.title,
  bn.content,
  c.name AS category,
  bn.published_at
FROM breaking_news bn
INNER JOIN categories c
  ON bn.category_id = c.id
WHERE c.name = ?
ORDER BY bn.published_at DESC
LIMIT ${limit}
OFFSET ${offset}
`;

const [rows] = await pool.execute(sql, [categoryName]);

  return rows;
};

exports.countByCategory = async (
  categoryName,
) => {
  const [rows] = await pool.execute(
    `
    SELECT COUNT(*) AS total
    FROM breaking_news bn
    INNER JOIN categories c
      ON bn.category_id = c.id
    WHERE c.name = ?
    `,
    [categoryName],
  );

  return rows[0].total;
};