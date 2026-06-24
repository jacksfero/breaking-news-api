const express = require('express');

const app = express();

const categoryRoutes = require(
  './routes/category.routes',
);

const newsRoutes = require(
  './routes/news.routes',
);

const errorHandler = require(
  './middlewares/errorHandler',
);

app.use(express.json());

app.use('/api', categoryRoutes);
app.use('/api', newsRoutes);

app.use(errorHandler);

module.exports = app;