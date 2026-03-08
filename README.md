# DeepSpace Backend Basics

A multi-endpoint API deployed on Vercel, connected to a DeepSpace widget. Built as part of the DeepSpace Backend Basics assignment.

## Live Links

| | |
|---|---|
| **API Base URL** | `https://deepspace-backend-basics.vercel.app` |
| **GitHub Repo** | `https://github.com/IcyeyeLOL/deepspace-backend-basics` |

---

## API Endpoints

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

Fetches a random joke from [JokeAPI](https://v2.jokeapi.dev). Your backend acts as a middleware layer — the widget calls your API, and your API calls an external service.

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
├── test.html          # Local browser test for both widget features
├── vercel.json        # Vercel deployment config
└── README.md
```

---

## Widget Features

- **Say Hello tab** — type your name, calls `/api/hello`, displays greeting
- **Get a Joke tab** — fetches a random joke from your backend, reveals punchline on click

---

## Tech Stack

- **Backend:** Node.js serverless functions (Vercel)
- **External API:** [JokeAPI](https://v2.jokeapi.dev)
- **Frontend:** React (DeepSpace widget)
- **Deployment:** Vercel

---

## Testing Locally

Open `test.html` directly in your browser to test both widget features against the live API.

Or run the Vercel dev server:

```bash
npm install -g vercel
vercel dev
```

Test endpoints in PowerShell:

```powershell
# Hello endpoint
Invoke-RestMethod -Uri "http://localhost:3000/api/hello" -Method POST -ContentType "application/json" -Body '{"name":"Kunle"}'

# Joke endpoint
Invoke-RestMethod -Uri "http://localhost:3000/api/joke"
```
