# Breaking News API

## Tech Stack

* Node.js
* Express.js
* MySQL

## Features

* Create Categories
* Get Categories
* Create Breaking News
* Get Latest News By Category
* Pagination
* Error Handling
* MySQL Foreign Keys
* Database Normalization

## Installation

```bash
npm install
```

## Environment Variables

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=breaking_news_db
```

## Run Application

```bash
npm run dev
```

## API Endpoints

### Categories

POST /api/categories

GET /api/categories

### Breaking News

POST /api/breaking-news

GET /api/breaking-news?category=Sports&page=1&limit=10

## Database Tables

* categories
* breaking_news
