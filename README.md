# CS-312 Mini-Project-4 – React + Node Blog

## Prereqs
- Node 18+ (or 20+)
- PostgreSQL 15+ (I used 18)

## Setup
1) Backend
   - cp .env.example .env  (or edit .env with your credentials)
   - npm install
   - npm start  (API at http://localhost:8000)

2) Database
   - psql -h localhost -U bloguser -d blog_app -f ./sql/schema.sql

3) Frontend
   - cd client
   - npm install
   - npm run dev (http://localhost:5173)

## API
- GET /api/posts  (alias: /blogs)
- POST /api/posts (auth)
- PUT /api/posts/:id (auth + owner)
- DELETE /api/posts/:id (auth + owner)
- POST /api/auth/signup
- POST /api/auth/signin
