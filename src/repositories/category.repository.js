
const pool = require('../config/db');

exports.create = async (name) => {
  const [result] = await pool.execute(
    'INSERT INTO categories (name) VALUES (?)',
    [name],
  );

  return result.insertId;
};

exports.findByName = async (name) => {
  const [rows] = await pool.execute(
    'SELECT * FROM categories WHERE name = ?',
    [name],
  );

  return rows[0];
};

exports.findAll = async () => {
  const [rows] = await pool.execute(
    'SELECT * FROM categories ORDER BY name'
  );

  return rows;
};


exports.findById = async (id) => {
  const [rows] = await pool.execute(
    `
    SELECT *
    FROM categories
    WHERE id = ?
    `,
    [id],
  );

  return rows[0];
};


/*

exports.create = async (name) => {
  const [result] = await pool.execute(
    `
    INSERT INTO categories(name)
    VALUES(?)
    `,
    [name],
  );

  return result.insertId;
};

exports.findByName = async (name) => {
  const [rows] = await pool.execute(
    `
    SELECT *
    FROM categories
    WHERE name = ?
    `,
    [name],
  );

  return rows[0];
};

exports.findById = async (id) => {
  const [rows] = await pool.execute(
    `
    SELECT *
    FROM categories
    WHERE id = ?
    `,
    [id],
  );

  return rows[0];
};

exports.findAll = async () => {
  const [rows] = await pool.execute(
    `
    SELECT *
    FROM categories
    ORDER BY name ASC
    `,
  );

  return rows;
};

*/