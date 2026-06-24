const express = require('express');

const router = express.Router();

const {
  createNews,
  getNewsByCategory,
} = require(
  '../controllers/news.controller',
);

router.post(
  '/breaking-news',
  createNews,
);

router.get(
  '/breaking-news',
  getNewsByCategory,
);

module.exports = router;