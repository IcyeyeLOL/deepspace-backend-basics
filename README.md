# DeepSpace Backend Basics

A multi-endpoint API deployed on Vercel, connected to a DeepSpace widget. Built as part of the DeepSpace Backend Basics assignment.

## Live API

**Base URL:** `https://deepspace-backend-basics.vercel.app`

---

### POST `/api/hello`

Accepts a name and returns a personalized greeting.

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

---

### GET `/api/joke`

Fetches a random programming/general joke from the [JokeAPI](https://v2.jokeapi.dev). This endpoint acts as a middleware layer — the widget calls your backend, and your backend calls an external API.

**Request:** No body required.

**Response:**
```json
{
  "setup": "How did you make your friend rage?",
  "punchline": "I implemented a greek question mark in his JavaScript code.",
  "category": "Programming"
}
```

**The chain:**
```
Widget → Your Vercel API → JokeAPI → back to Widget
```

---

## Project Structure

```
deepspace-backend-basics/
├── api/
│   ├── hello.js       # POST — returns a greeting
│   └── joke.js        # GET — fetches joke from external API
├── widget/
│   └── Widget.jsx     # React widget with two tabs for DeepSpace
├── vercel.json        # Vercel deployment config
└── README.md
```

## Tech Stack

- **Backend:** Node.js serverless functions (Vercel)
- **External API:** [JokeAPI](https://v2.jokeapi.dev)
- **Frontend:** React (DeepSpace widget)
- **Deployment:** Vercel

## Widget Features

- **Say Hello tab** — type your name, calls `/api/hello`, displays greeting
- **Get a Joke tab** — fetches a random joke from your backend, reveals punchline on click

## Running Locally

```bash
npm install -g vercel
vercel dev
```

Test the hello endpoint:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/hello" -Method POST -ContentType "application/json" -Body '{"name":"Kunle"}'
```

Test the joke endpoint:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/joke"
```
