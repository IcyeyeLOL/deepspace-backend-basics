# DeepSpace Backend Basics

A simple Express-style API deployed on Vercel, connected to a DeepSpace widget. Built as part of the DeepSpace Backend Basics assignment.

## Live API

**Base URL:** `https://deepspace-backend-basics.vercel.app`

### POST `/api/hello`

Accepts a name and returns a greeting.

**Request:**
```json
{
  "name": "Kunle"
}
```

**Response:**
```json
{
  "message": "Hello, Kunle!"
}
```

## Project Structure

```
deepspace-backend-basics/
├── api/
│   └── hello.js       # Vercel serverless function
├── widget/
│   └── Widget.jsx     # React widget for DeepSpace
├── vercel.json        # Vercel deployment config
└── README.md
```

## Tech Stack

- **Backend:** Node.js serverless function (Vercel)
- **Frontend:** React (DeepSpace widget)
- **Deployment:** Vercel

## How It Works

1. User types their name into the widget
2. Widget sends a `POST` request to `/api/hello`
3. API returns a greeting message
4. Widget displays the response on screen

## Running Locally

```bash
npm install -g vercel
vercel dev
```

Then test with:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/hello" -Method POST -ContentType "application/json" -Body '{"name":"Kunle"}'
```
