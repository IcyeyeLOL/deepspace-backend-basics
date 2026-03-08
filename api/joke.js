export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const response = await fetch(
      'https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,racist,sexist,explicit&type=twopart'
    );

    if (!response.ok) {
      throw new Error('Failed to fetch joke');
    }

    const data = await response.json();

    return res.status(200).json({
      setup: data.setup,
      punchline: data.delivery,
      category: data.category,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Could not fetch a joke right now.' });
  }
}
