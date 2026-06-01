const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'myuser',
  password: process.env.DB_PASSWORD || 'mypassword',
  database: process.env.DB_NAME || 'mydb',
  port: process.env.DB_PORT || 5432,
});

app.get('/', async (req, res) => {
  try {
    const dbRes = await pool.query('SELECT NOW()');
    res.json({
      status: "Успех!",
      message: "Бекендът работи и е свързан с PostgreSQL базата данни!",
      db_time: dbRes.rows[0].now
    });
  } catch (err) {
    res.status(500).json({ status: "Грешка", error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Сървърът е стартиран на порт ${port}`);
});