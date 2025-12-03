# GDGC Member Profiles

Full-stack application displaying GDGC Vellore Institute of Technology organizers.

## Quick Start

### 1. Start Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```
Backend will run on http://localhost:3000

### 2. Start Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
Frontend will run on http://localhost:5173

### 3. Test Backend API
```bash
cd backend
node test-api.js
```

## API Endpoints

- `GET /` - API status and info
- `GET /members` - Get all members
- `GET /members/:id` - Get member by ID

## Features

- ✨ Animated splash screen with Google branding
- 👥 Member cards with real photos from official GDGC website
- 🔍 Search by name or bio
- 🎯 Filter by role and skills
- 🌓 Light/Dark mode with localStorage persistence
- 📱 Fully responsive design
- ⚡ Fast loading with error states

## Tech Stack

**Backend:** Node.js, Express, CORS  
**Frontend:** React, Vite  
**Styling:** Pure CSS with Google Material Design principles
