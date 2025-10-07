# Parwaaz Backend (scaffold)

This is a simple Express.js backend scaffold added automatically.

## Install
```bash
cd backend
npm install
```

## Run
```bash
npm start
# or for development (requires nodemon)
npm run dev
```

## Available endpoints
- `GET /api/health` - health check
- `POST /api/contact` - accepts JSON { name, email, message } and echoes back