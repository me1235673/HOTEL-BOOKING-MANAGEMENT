# Hotel Booking Management (Minimal Starter)

Structure:
```
hotel_booking_project/
├─ frontend/
│  ├─ package.json
│  ├─ Dockerfile (optional)
│  └─ src/
│     ├─ index.html
│     ├─ index.js
│     └─ App.js
├─ backend/
│  ├─ package.json
│  ├─ Dockerfile
│  └─ index.js
└─ docker-compose.yml
```

Quick start (locally):
- Frontend: `cd frontend && npm install && npm run start` (Parcel serves on port 3000)
- Backend: `cd backend && npm install && npm start` (Express listens on port 4000)
- Or, with Docker: `docker-compose up --build`
